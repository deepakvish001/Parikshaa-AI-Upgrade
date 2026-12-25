#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* reading i says: height[v[i]] - height[u[i]] = d[i]. Return the largest known difference. */
long long widest_gap(int n, int m, const int* u, const int* v, const int* d) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    long long* w = (long long*)malloc((2 * m + 1) * sizeof(long long));
    for (int i = 0; i <= n; i++) head[i] = -1;
    int e = 0;
    for (int i = 0; i < m; i++) {
        to[e] = v[i]; w[e] = d[i]; next[e] = head[u[i]]; head[u[i]] = e++;
        to[e] = u[i]; w[e] = -(long long)d[i]; next[e] = head[v[i]]; head[v[i]] = e++;
    }
    long long* height = (long long*)calloc(n + 1, sizeof(long long));
    char* seen = (char*)calloc(n + 1, 1);
    int* order = (int*)malloc((n + 1) * sizeof(int));
    long long best = 0;
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        seen[start] = 1;
        order[0] = start;
        int size = 1;
        long long low = 0, high = 0;
        for (int i = 0; i < size; i++) {
            int x = order[i];
            for (int k = head[x]; k >= 0; k = next[k]) {
                int y = to[k];
                if (seen[y]) continue;
                seen[y] = 1;
                height[y] = height[x] + w[k];
                if (height[y] < low) low = height[y];
                if (height[y] > high) high = height[y];
                order[size++] = y;
            }
        }
        if (high - low > best) best = high - low;
    }
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* d = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &d[i]);
    printf("%lld\n", widest_gap(n, m, u, v, d));
    return 0;
}
