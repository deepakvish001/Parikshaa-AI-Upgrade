#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *head_, *next_, *to_;

static int* spread(int n, const int* sources, int count, int* order, int* parent) {
    int* dist = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) dist[i] = -1;
    int size = 0;
    for (int i = 0; i < count; i++) {
        dist[sources[i]] = 0;
        order[size++] = sources[i];
    }
    for (int at = 0; at < size; at++) {
        int v = order[at];
        for (int e = head_[v]; e >= 0; e = next_[e]) {
            int w = to_[e];
            if (dist[w] < 0) {
                dist[w] = dist[v] + 1;
                parent[w] = v;
                order[size++] = w;
            }
        }
    }
    return dist;
}

static int* from_one_place(int n, int v) {
    int* order = (int*)malloc((n + 1) * sizeof(int));
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* dist = spread(n, &v, 1, order, parent);
    free(order);
    free(parent);
    return dist;
}

static int farthest(int k, const int* waiting, const int* value, int skip) {
    int best = waiting[0] != skip ? waiting[0] : waiting[k - 1];
    for (int i = 0; i < k; i++)
        if (waiting[i] != skip && value[waiting[i]] > value[best]) best = waiting[i];
    return best;
}

/* Corridor i joins u[i] and v[i]. Writes the answer for the desk at s into out[s - 1]. */
void least_walk(int n, const int* u, const int* v, int k, const int* waiting, int* out) {
    head_ = (int*)malloc((n + 1) * sizeof(int));
    next_ = (int*)malloc(2 * n * sizeof(int));
    to_ = (int*)malloc(2 * n * sizeof(int));
    for (int i = 0; i <= n; i++) head_[i] = -1;
    for (int i = 0; i < n - 1; i++) {
        to_[2 * i] = v[i];
        next_[2 * i] = head_[u[i]];
        head_[u[i]] = 2 * i;
        to_[2 * i + 1] = u[i];
        next_[2 * i + 1] = head_[v[i]];
        head_[v[i]] = 2 * i + 1;
    }
    int* order = (int*)malloc((n + 1) * sizeof(int));
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* reach = from_one_place(n, waiting[0]);
    int first = farthest(k, waiting, reach, 0);
    int* from_first = spread(n, &first, 1, order, parent);
    int second = farthest(k, waiting, from_first, 0);
    char* needed = (char*)calloc(n + 1, 1);
    for (int i = 0; i < k; i++) needed[waiting[i]] = 1;
    for (int i = n - 1; i > 0; i--)
        if (needed[order[i]]) needed[parent[order[i]]] = 1;
    int* core = (int*)malloc(n * sizeof(int));
    int size = 0;
    for (int x = 1; x <= n; x++)
        if (needed[x]) core[size++] = x;
    int* near_core = spread(n, core, size, order, parent);
    int* join = (int*)calloc(n + 1, sizeof(int));
    int* value = (int*)calloc(n + 1, sizeof(int));
    int* ends[2];
    ends[0] = from_first;
    ends[1] = from_one_place(n, second);
    for (int side = 0; side < 2; side++) {
        const int* from_end = ends[side];
        for (int x = 1; x <= n; x++) value[x] = reach[x] + from_end[x];
        int one = farthest(k, waiting, value, 0);
        int* d1 = from_one_place(n, one);
        for (int x = 1; x <= n; x++) value[x] = d1[x] + from_end[x];
        int two = k > 1 ? farthest(k, waiting, value, one) : one;
        int* d2 = from_one_place(n, two);
        for (int s = 1; s <= n; s++) {
            int p = d1[s] + from_end[one], q = d2[s] + from_end[two];
            int both = (from_end[s] + (p > q ? p : q)) / 2;
            if (both > join[s]) join[s] = both;
        }
        free(d1);
        free(d2);
    }
    for (int s = 1; s <= n; s++) out[s - 1] = 2 * (size - 1 + near_core[s]) - join[s];
    free(head_);
    free(next_);
    free(to_);
    free(order);
    free(parent);
    free(reach);
    free(needed);
    free(core);
    free(near_core);
    free(join);
    free(value);
    free(ends[0]);
    free(ends[1]);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* u = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    int* waiting = (int*)malloc(k * sizeof(int));
    int* out = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &u[i], &v[i]);
    for (int i = 0; i < k; i++) scanf("%d", &waiting[i]);
    least_walk(n, u, v, k, waiting, out);
    for (int i = 0; i < n; i++) printf("%d ", out[i]);
    printf("\n");
    free(u);
    free(v);
    free(waiting);
    free(out);
    return 0;
}
