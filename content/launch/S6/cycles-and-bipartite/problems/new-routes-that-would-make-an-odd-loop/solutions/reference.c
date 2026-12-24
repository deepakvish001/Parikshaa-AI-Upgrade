#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long bad_new_routes(int n, int m, const int* a, const int* b) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* side = (int*)malloc((n + 1) * sizeof(int));
    int* group = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = side[i] = -1;
    int e = 0;
    for (int i = 0; i < m; i++) {
        to[e] = b[i];
        next[e] = head[a[i]];
        head[a[i]] = e++;
        to[e] = a[i];
        next[e] = head[b[i]];
        head[b[i]] = e++;
    }
    long long total = 0;
    int bad = 0;
    for (int start = 1; start <= n && !bad; start++) {
        if (side[start] != -1) continue;
        side[start] = 0;
        int size = 0;
        long long ones = 0;
        group[size++] = start;
        for (int i = 0; i < size && !bad; i++) {
            int u = group[i];
            for (int k = head[u]; k >= 0; k = next[k]) {
                int v = to[k];
                if (side[v] == -1) {
                    side[v] = 1 - side[u];
                    ones += side[v];
                    group[size++] = v;
                } else if (side[v] == side[u]) {
                    bad = 1;
                }
            }
        }
        long long zeros = size - ones;
        total += zeros * (zeros - 1) / 2 + ones * (ones - 1) / 2;
    }
    free(head); free(next); free(to); free(side); free(group);
    return bad ? -1 : total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%lld\n", bad_new_routes(n, m, a, b));
    free(a); free(b);
    return 0;
}
