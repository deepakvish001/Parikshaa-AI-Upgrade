#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long min_tiredness(int n, long long K, const long long* len, const long long* cost) {
    static long long prefix[100005], best[100005];
    static int q[100005];
    for (int i = 0; i < n; i++) {
        if (len[i] > K) return -1;
        prefix[i + 1] = prefix[i] + len[i];
    }
    int head = 0, tail = 1;
    for (int i = 1; i <= n; i++) {
        while (prefix[i] - prefix[q[head]] > K) head++;
        best[i] = best[q[head]] + (i < n ? cost[i - 1] : 0);
        while (tail > head && best[q[tail - 1]] >= best[i]) tail--;
        q[tail++] = i;
    }
    return best[n];
}

int main(void) {
    static long long len[100005], cost[100005];
    int n;
    long long K;
    if (scanf("%d %lld", &n, &K) != 2) return 0;
    for (int i = 0; i < n; i++) if (scanf("%lld", &len[i]) != 1) return 0;
    for (int i = 0; i < n - 1; i++) if (scanf("%lld", &cost[i]) != 1) return 0;
    printf("%lld\n", min_tiredness(n, K, len, cost));
    return 0;
}
