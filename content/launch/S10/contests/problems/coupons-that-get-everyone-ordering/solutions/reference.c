#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}
/* t[i] and c[i] for i = 1..n; a[j] and b[j] are friends. Return the smallest total cost. */
long long cheapest_coupons(int n, const int* t, const int* c, const int* a, const int* b) {
    int* start = (int*)calloc(n + 3, sizeof(int));
    int* to = (int*)calloc(2 * n + 1, sizeof(int));
    for (int j = 0; j < n - 1; j++) start[a[j] + 2]++, start[b[j] + 2]++;
    for (int v = 2; v <= n + 2; v++) start[v] += start[v - 1];
    for (int j = 0; j < n - 1; j++) to[start[a[j] + 1]++] = b[j], to[start[b[j] + 1]++] = a[j];
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    order[0] = 1;
    int size = 1;
    for (int i = 0; i < size; i++) {
        int v = order[i];
        for (int e = start[v]; e < start[v + 1]; e++)
            if (to[e] != parent[v]) parent[to[e]] = v, order[size++] = to[e];
    }
    long long* alone = (long long*)calloc(n + 1, sizeof(long long));
    long long* helped = (long long*)calloc(n + 1, sizeof(long long));
    long long* after = (long long*)calloc(n + 1, sizeof(long long));
    long long* extra = (long long*)calloc(2 * n + 1, sizeof(long long));
    int* filled = (int*)calloc(n + 1, sizeof(int));
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i];
        long long* mine = extra + start[v];
        int kids = filled[v];
        qsort(mine, kids, sizeof(long long), by_value);
        long long answer[2];
        for (int h = 0; h < 2; h++) {
            int need = t[v] - h > 0 ? t[v] - h : 0;
            long long best = c[v] + after[v];
            if (need <= kids) {
                long long sum = after[v];
                for (int k = 0; k < need; k++) sum += mine[k];
                if (sum < best) best = sum;
            }
            answer[h] = best;
        }
        alone[v] = answer[0], helped[v] = answer[1];
        int p = parent[v];
        if (p) {
            after[p] += helped[v];
            extra[start[p] + filled[p]++] = alone[v] - helped[v];
        }
    }
    long long result = alone[1];
    free(start), free(to), free(parent), free(order);
    free(alone), free(helped), free(after), free(extra), free(filled);
    return result;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* t = (int*)calloc(n + 1, sizeof(int));
    int* c = (int*)calloc(n + 1, sizeof(int));
    int* a = (int*)calloc(n, sizeof(int));
    int* b = (int*)calloc(n, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &t[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &c[i]);
    for (int j = 0; j < n - 1; j++) scanf("%d %d", &a[j], &b[j]);
    printf("%lld\n", cheapest_coupons(n, t, c, a, b));
    free(t), free(c), free(a), free(b);
    return 0;
}
