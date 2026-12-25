#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

static uint64_t reach[1100000 / 64 + 2];
static int groups[2000002];

int narrowest_banner(int n, const int* len) {
    int total = 0, most = 0;
    for (int i = 0; i < n; i++) {
        total += len[i] + 1;
        groups[len[i] + 1]++;
        if (len[i] + 1 > most) most = len[i] + 1;
    }
    int half = total / 2, words = half / 64 + 1;
    reach[0] = 1;
    for (int value = 2; value <= most; value++) {
        int count = groups[value];
        for (int size = 1; count > 0; size *= 2) {
            int take = size < count ? size : count;
            count -= take;
            if ((long long)take * value > half) continue;
            int s = take * value, q = s / 64, r = s % 64;
            for (int w = words - 1; w >= q; w--) {
                uint64_t v = reach[w - q] << r;
                if (r > 0 && w > q) v |= reach[w - q - 1] >> (64 - r);
                reach[w] |= v;
            }
        }
    }
    int a = half;
    while (!(reach[a / 64] >> (a % 64) & 1)) a--;
    return total - a - 1;
}

int main(void) {
    static int len[100000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &len[i]);
    printf("%d\n", narrowest_banner(n, len));
    return 0;
}
