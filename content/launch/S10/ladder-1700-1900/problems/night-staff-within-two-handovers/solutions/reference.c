#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* nxt[i] and cost[i] belong to tower i (index 0 is unused). */
long long cheapest_staff(int n, const int* nxt, const long long* cost) {
    long long far = 1LL << 60;
    int* waiting = calloc(n + 1, sizeof(int));
    int* ready = malloc((n + 1) * sizeof(int));
    int* loop = malloc((n + 1) * sizeof(int));
    long long(*own)[3] = calloc(n + 1, sizeof(*own));
    for (int i = 1; i <= n; i++) waiting[nxt[i]]++;
    int size = 0;
    for (int i = 1; i <= n; i++) {
        own[i][0] = cost[i];
        if (!waiting[i]) ready[size++] = i;
    }
    for (int k = 0; k < size; k++) {
        int u = ready[k], p = nxt[u];
        long long a = own[u][0], b = own[u][1], c = own[u][2];
        own[p][0] += a < b ? a : b;
        own[p][1] += a < c ? a : c;
        own[p][2] += a;
        if (--waiting[p] == 0) ready[size++] = p;
    }
    long long total = 0;
    for (int start = 1; start <= n; start++) {
        if (!waiting[start]) continue;
        int len = 0;
        for (int x = start; waiting[x]; x = nxt[x]) {
            waiting[x] = 0;
            loop[len++] = x;
        }
        long long* first = own[loop[0]];
        long long best = len == 1 ? first[0] : far;
        if (len > 1) {
            for (int s = 0; s < 3; s++) {
                long long* last = own[loop[len - 1]];
                long long a = last[0], b = s == 0 ? last[1] : far, c = s == 1 ? last[2] : far;
                for (int i = len - 2; i > 0; i--) {
                    long long* f = own[loop[i]];
                    long long low = a < b ? a : b;
                    if (c < low) low = c;
                    long long na = f[0] + low, nb = f[1] + a, nc = f[2] + b;
                    a = na;
                    b = nb;
                    c = nc;
                }
                long long tail = a;
                if (s == 0) {
                    if (b < tail) tail = b;
                    if (c < tail) tail = c;
                }
                if (s == 2) tail = b;
                if (first[s] + tail < best) best = first[s] + tail;
            }
        }
        total += best;
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* nxt = calloc(n + 1, sizeof(int));
    long long* cost = calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
    for (int i = 1; i <= n; i++) scanf("%lld", &cost[i]);
    printf("%lld\n", cheapest_staff(n, nxt, cost));
    return 0;
}
