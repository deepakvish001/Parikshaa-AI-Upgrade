#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* belt i goes from a[i] to b[i]; check[0] is about station 1. */
long long inspected_routes(int n, int m, const int* a, const int* b, const char* check) {
    const long long MOD = 1000000007;
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* nxt = (int*)calloc(m + 1, sizeof(int));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n + 1, sizeof(int));
    long long* raw = (long long*)calloc(n + 1, sizeof(long long));
    long long* safe = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < m; i++) {
        nxt[i + 1] = head[a[i]];
        head[a[i]] = i + 1;
        waiting[b[i]]++;
    }
    raw[1] = 1;
    int len = 0;
    for (int v = 1; v <= n; v++)
        if (waiting[v] == 0) order[len++] = v;
    for (int h = 0; h < len; h++) {
        int u = order[h];
        if (check[u - 1] == '1') {
            safe[u] = (safe[u] + raw[u]) % MOD;
            raw[u] = 0;
        }
        for (int e = head[u]; e; e = nxt[e]) {
            int v = b[e - 1];
            raw[v] = (raw[v] + raw[u]) % MOD;
            safe[v] = (safe[v] + safe[u]) % MOD;
            if (--waiting[v] == 0) order[len++] = v;
        }
    }
    return safe[n];
}

int main(void) {
    static int a[50005], b[50005];
    static char check[50005];
    int n, m;
    if (scanf("%d %d %50004s", &n, &m, check) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%lld\n", inspected_routes(n, m, a, b, check));
    return 0;
}
