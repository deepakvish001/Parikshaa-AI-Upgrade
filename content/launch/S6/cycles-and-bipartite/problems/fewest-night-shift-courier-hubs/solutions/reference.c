#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_night_hubs(int n, int m, const int* a, const int* b) {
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
    int total = 0;
    for (int start = 1; start <= n && total >= 0; start++) {
        if (side[start] != -1) continue;
        side[start] = 0;
        int size = 0, ones = 0, bad = 0;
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
        if (bad) total = -1;
        else total += ones < size - ones ? ones : size - ones;
    }
    free(head); free(next); free(to); free(side); free(group);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", fewest_night_hubs(n, m, a, b));
    free(a); free(b);
    return 0;
}
