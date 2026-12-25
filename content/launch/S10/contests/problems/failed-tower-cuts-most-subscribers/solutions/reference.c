#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* links[2i] and links[2i + 1] are the ends of link i. Returns the tower and writes the subscribers lost. */
int worst_tower(int n, const int* s, const char* fibre, int m, const int* links, long long* lost) {
    int total = 2 * (m + n);
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* to = (int*)malloc(total * sizeof(int));
    int* after = (int*)malloc(total * sizeof(int));
    int edges = 0;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m + n; i++) {
        int u, v;
        if (i < m) {
            u = links[2 * i];
            v = links[2 * i + 1];
        } else {
            v = i - m + 1;
            if (fibre[v - 1] != '1') continue;
            u = 0;
        }
        to[edges] = v;
        after[edges] = head[u];
        head[u] = edges++;
        to[edges] = u;
        after[edges] = head[v];
        head[v] = edges++;
    }
    int* disc = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)calloc(n + 1, sizeof(int));
    long long* below = (long long*)calloc(n + 1, sizeof(long long));
    long long* loss = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) below[i] = loss[i] = s[i - 1];
    parent[0] = -1;
    int timer = 1, size = 1;
    disc[0] = low[0] = 1;
    while (size > 0) {
        int v = stack[size - 1];
        if (head[v] >= 0) {
            int w = to[head[v]];
            head[v] = after[head[v]];
            if (disc[w] == 0) {
                disc[w] = low[w] = ++timer;
                parent[w] = v;
                stack[size++] = w;
            } else if (w != parent[v] && disc[w] < low[v]) {
                low[v] = disc[w];
            }
        } else {
            size--;
            int p = parent[v];
            if (p >= 0) {
                if (low[v] < low[p]) low[p] = low[v];
                below[p] += below[v];
                if (p > 0 && low[v] >= disc[p]) loss[p] += below[v];
            }
        }
    }
    int best = 1;
    for (int i = 2; i <= n; i++)
        if (loss[i] > loss[best]) best = i;
    *lost = loss[best];
    free(head);
    free(to);
    free(after);
    free(disc);
    free(low);
    free(parent);
    free(stack);
    free(below);
    free(loss);
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* s = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    char* fibre = (char*)malloc(n + 1);
    scanf("%s", fibre);
    int* links = (int*)malloc((2 * m + 1) * sizeof(int));
    for (int i = 0; i < 2 * m; i++) scanf("%d", &links[i]);
    long long lost;
    int tower = worst_tower(n, s, fibre, m, links, &lost);
    printf("%d %lld\n", tower, lost);
    return 0;
}
