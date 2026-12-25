#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the smallest cost for exactly t blocks, or -1. */
long long min_cost(int n, int m, int t, const int* colour, long long cost[100][20]) {
    const long long none = 1000000000LL;
    static long long best[101][20], after[101][20];
    for (int g = 0; g <= t; g++)
        for (int c = 0; c < m; c++) best[g][c] = none;
    for (int i = 0; i < n; i++) {
        for (int g = 0; g <= t; g++)
            for (int c = 0; c < m; c++) after[g][c] = none;
        for (int g = 1; g <= t; g++) {
            long long top = none, second = none;
            int where = -1;
            for (int c = 0; c < m; c++) {
                long long v = best[g - 1][c];
                if (v < top) {
                    second = top;
                    top = v;
                    where = c;
                } else if (v < second) {
                    second = v;
                }
            }
            for (int c = 0; c < m; c++) {
                if (colour[i] && colour[i] != c + 1) continue;
                long long price = colour[i] ? 0 : cost[i][c];
                long long fresh = c == where ? second : top;
                if (i == 0) fresh = g == 1 ? 0 : none;
                long long value = (best[g][c] < fresh ? best[g][c] : fresh) + price;
                after[g][c] = value < none ? value : none;
            }
        }
        memcpy(best, after, sizeof(best));
    }
    long long answer = none;
    for (int c = 0; c < m; c++)
        if (best[t][c] < answer) answer = best[t][c];
    return answer >= none ? -1 : answer;
}

int main(void) {
    int n, m, t;
    if (scanf("%d %d %d", &n, &m, &t) != 3) return 0;
    static int colour[100];
    static long long cost[100][20];
    for (int i = 0; i < n; i++) scanf("%d", &colour[i]);
    for (int i = 0; i < n; i++)
        for (int c = 0; c < m; c++) scanf("%lld", &cost[i][c]);
    printf("%lld\n", min_cost(n, m, t, colour, cost));
    return 0;
}
