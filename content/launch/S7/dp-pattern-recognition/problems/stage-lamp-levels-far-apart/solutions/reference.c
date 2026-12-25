#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_shows(int d, const int* lo, const int* hi, int n) {
    const int mod = 1000000007, top = 2000;
    static int ways[2001], pre[2001], cur[2001];
    for (int v = lo[0]; v <= hi[0]; v++) ways[v] = 1;
    for (int i = 1; i < n; i++) {
        int run = 0;
        for (int v = 0; v <= top; v++) {
            run = (run + ways[v]) % mod;
            pre[v] = run;
            cur[v] = 0;
        }
        for (int v = lo[i]; v <= hi[i]; v++) {
            long long value = run;
            if (d > 0) {
                value = v >= d ? pre[v - d] : 0;
                if (v + d <= top) value += run - pre[v + d - 1] + mod;
            }
            cur[v] = (int)(value % mod);
        }
        for (int v = 0; v <= top; v++) ways[v] = cur[v];
    }
    long long answer = 0;
    for (int v = 0; v <= top; v++) answer += ways[v];
    return (int)(answer % mod);
}

int main(void) {
    static int lo[1500], hi[1500];
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &lo[i], &hi[i]);
    printf("%d\n", count_shows(d, lo, hi, n));
    return 0;
}
