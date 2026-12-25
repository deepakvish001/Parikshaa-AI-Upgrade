#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long sizes[100], ways[101][41];

static long long upto(long long x, int need, int n) {
    if (x <= 0) return 0;
    int i = n - 1;
    while (sizes[i] > x) i--;
    long long total = 0;
    while (i >= 0 && need > 0) {
        if (sizes[i] <= x) {
            total += ways[i][need];
            x -= sizes[i];
            need--;
            i -= 2;
        } else {
            i--;
        }
    }
    return total + (need == 0);
}
/* queries[i] is {L, R, k}. Writes the t counts into res. */
void count_doses(int t, long long queries[][3], long long* res) {
    sizes[0] = 1;
    sizes[1] = 2;
    int n = 2;
    while (sizes[n - 1] <= 1000000000000000LL) {
        sizes[n] = sizes[n - 1] + sizes[n - 2];
        n++;
    }
    for (int i = 0; i <= n; i++) ways[i][0] = 1;
    ways[1][1] = 1;
    for (int i = 2; i <= n; i++)
        for (int j = 1; j <= 40; j++) ways[i][j] = ways[i - 1][j] + ways[i - 2][j - 1];
    for (int q = 0; q < t; q++) {
        int k = (int)queries[q][2];
        res[q] = upto(queries[q][1], k, n) - upto(queries[q][0] - 1, k, n);
    }
}

int main(void) {
    static long long queries[10000][3], res[10000];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) scanf("%lld %lld %lld", &queries[i][0], &queries[i][1], &queries[i][2]);
    count_doses(t, queries, res);
    for (int i = 0; i < t; i++) printf("%lld\n", res[i]);
    return 0;
}
