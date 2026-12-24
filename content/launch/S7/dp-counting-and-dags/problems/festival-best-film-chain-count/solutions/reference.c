#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* film i has score s[i - 1]; b[j] can follow a[j]. Returns the best value and writes the number of plans. */
long long best_plans(int n, const int* s, int m, const int* a, const int* b, long long* plans) {
    const long long mod = 1000000007;
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((m + 1) * sizeof(int));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc((n + 1) * sizeof(int));
    long long* before = (long long*)calloc(n + 1, sizeof(long long));
    long long* ways = (long long*)malloc((n + 1) * sizeof(long long));
    for (int i = 0; i <= n; i++) {
        head[i] = -1;
        ways[i] = 1;
    }
    for (int i = 0; i < m; i++) {
        nxt[i] = head[a[i]];
        head[a[i]] = i;
        waiting[b[i]]++;
    }
    int size = 0;
    for (int u = 1; u <= n; u++)
        if (waiting[u] == 0) order[size++] = u;
    for (int at = 0; at < size; at++) {
        int u = order[at];
        long long total = before[u] + s[u - 1];
        for (int e = head[u]; e >= 0; e = nxt[e]) {
            int v = b[e];
            if (total > before[v]) {
                before[v] = total;
                ways[v] = ways[u];
            } else if (total == before[v]) {
                ways[v] = (ways[v] + ways[u]) % mod;
            }
            if (--waiting[v] == 0) order[size++] = v;
        }
    }
    long long best = before[1] + s[0], count = 0;
    for (int u = 2; u <= n; u++)
        if (before[u] + s[u - 1] > best) best = before[u] + s[u - 1];
    for (int u = 1; u <= n; u++)
        if (before[u] + s[u - 1] == best) count = (count + ways[u]) % mod;
    *plans = count;
    free(head);
    free(nxt);
    free(waiting);
    free(order);
    free(before);
    free(ways);
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* s = (int*)malloc((n + 1) * sizeof(int));
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    long long plans;
    long long best = best_plans(n, s, m, a, b, &plans);
    printf("%lld %lld\n", best, plans);
    free(s);
    free(a);
    free(b);
    return 0;
}
