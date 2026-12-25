#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return how many x in 1..n use the same ink as k * x. */
long long count_same_ink(long long n, int k, const int* w) {
    char s[24];
    sprintf(s, "%lld", n);
    int size = (int)strlen(s);
    enum { SHIFT = 200, WIDTH = 401 };
    size_t cells = (size_t)k * 2 * WIDTH;
    long long* states = (long long*)calloc(cells, sizeof(long long));
    long long* following = (long long*)calloc(cells, sizeof(long long));
    states[SHIFT] = 1;
    long long total = 0;
    for (int i = 0; i < size; i++) {
        int a = s[size - 1 - i] - '0';
        memset(following, 0, cells * sizeof(long long));
        for (int carry = 0; carry < k; carry++) {
            for (int over = 0; over < 2; over++) {
                const long long* table = states + (carry * 2 + over) * WIDTH;
                for (int d = 0; d < 10; d++) {
                    int value = k * d + carry;
                    int delta = w[value % 10] - w[d];
                    int up = value / 10;
                    int greater = d == a ? over : (d > a ? 1 : 0);
                    if (d > 0 && (i + 1 < size || !greater)) {
                        int extra = delta;
                        for (int rest = up; rest; rest /= 10) extra += w[rest % 10];
                        if (extra >= -SHIFT && extra <= SHIFT) total += table[SHIFT - extra];
                    }
                    if (i + 1 < size) {
                        long long* target = following + (up * 2 + greater) * WIDTH;
                        for (int x = 0; x < WIDTH; x++)
                            if (table[x]) target[x + delta] += table[x];
                    }
                }
            }
        }
        long long* swap = states;
        states = following;
        following = swap;
    }
    free(states);
    free(following);
    return total;
}

int main(void) {
    long long n;
    int k, w[10];
    if (scanf("%lld %d", &n, &k) != 2) return 0;
    for (int i = 0; i < 10; i++) scanf("%d", &w[i]);
    printf("%lld\n", count_same_ink(n, k, w));
    return 0;
}
