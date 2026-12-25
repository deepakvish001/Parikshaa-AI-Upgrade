#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int ring_zones(int n, int m, const int* a, const int* b) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* deg = (int*)calloc(n + 1, sizeof(int));
    char* seen = (char*)calloc(n + 1, 1);
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    int e = 0;
    for (int i = 0; i < m; i++) {
        to[e] = b[i];
        next[e] = head[a[i]];
        head[a[i]] = e++;
        to[e] = a[i];
        next[e] = head[b[i]];
        head[b[i]] = e++;
        deg[a[i]]++;
        deg[b[i]]++;
    }
    int ringed = 0;
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        seen[start] = 1;
        int top = 0;
        stack[top++] = start;
        long long hubs = 0, ends = 0;
        while (top > 0) {
            int u = stack[--top];
            hubs++;
            ends += deg[u];
            for (int k = head[u]; k >= 0; k = next[k])
                if (!seen[to[k]]) {
                    seen[to[k]] = 1;
                    stack[top++] = to[k];
                }
        }
        if (ends >= 2 * hubs) ringed++;
    }
    free(head); free(next); free(to); free(deg); free(seen); free(stack);
    return ringed;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", ring_zones(n, m, a, b));
    free(a); free(b);
    return 0;
}
