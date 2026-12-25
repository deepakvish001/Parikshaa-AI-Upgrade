#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* lost has m exponents, w has t parcel weights. Writes the t answers into res. */
void next_weights(int m, const int* lost, int t, const long long* w, long long* res) {
    int broken[36] = {0};
    for (int i = 0; i < m; i++) broken[lost[i]] = 1;
    for (int i = 0; i < t; i++) {
        long long x = w[i], v = w[i];
        int d[36] = {0};
        for (int j = 0; v > 0; j++) {
            int r = (int)(v % 3);
            if (r == 2) r = -1;
            d[j] = r;
            v = (v - r) / 3;
        }
        int top = -1;
        for (int k = 0; k < 31; k++)
            if (broken[k] && d[k] != 0) top = k;
        if (top >= 0) {
            int p = top;
            if (d[top] == -1) {
                d[p] = 0;
            } else {
                p = top + 1;
                while (broken[p] || d[p] == 1) p++;
                d[p]++;
            }
            for (int k = 0; k < p; k++) d[k] = broken[k] ? 0 : -1;
            x = 0;
            long long power = 1;
            for (int k = 0; k < 36; k++) {
                x += d[k] * power;
                power *= 3;
            }
        }
        res[i] = x;
    }
}

int main(void) {
    static int lost[64];
    static long long w[20000], res[20000];
    int m, t;
    if (scanf("%d %d", &m, &t) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d", &lost[i]);
    for (int i = 0; i < t; i++) scanf("%lld", &w[i]);
    next_weights(m, lost, t, w, res);
    for (int i = 0; i < t; i++) printf("%lld\n", res[i]);
    return 0;
}
