#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_number(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* An arrangement is one number: 4 bits per thread. Packed values are code * 32 + cards used. */
static int spread(long long start, int t, int cards[][12], int from, int step, int how, long long* all, long long* ways) {
    int size = 1;
    all[0] = start * 32;
    for (int k = 0; k < how; k++) {
        const int* p = cards[from + k * step];
        int up[16], down[16];
        for (int h = 0; h < t; h++) {
            up[h] = p[h] - 1;
            down[p[h] - 1] = h;
        }
        for (int i = 0; i < size; i++) {
            long long code = all[i] / 32, a = 0, b = 0;
            for (int x = 0; x < t; x++) {
                int h = (code >> (4 * x)) & 15;
                a |= (long long)up[h] << (4 * x);
                b |= (long long)down[h] << (4 * x);
            }
            int used = all[i] % 32 + 1;
            all[size + 2 * i] = a * 32 + used;
            all[size + 2 * i + 1] = b * 32 + used;
        }
        size *= 3;
    }
    qsort(all, size, sizeof(long long), by_number);
    int m = 0;
    for (int i = 0; i < size; i++) {
        if (m > 0 && all[m - 1] / 32 == all[i] / 32) {
            if (all[m - 1] == all[i]) ways[m - 1]++;
        } else {
            all[m] = all[i];
            ways[m++] = 1;
        }
    }
    return m;
}

/* Returns the fewest cards, or -1, and writes the number of ways. */
int fewest_cards(int n, int t, const int* goal, int cards[][12], long long* ways) {
    int half = n / 2;
    long long start = 0, end = 0;
    for (int x = 0; x < t; x++) {
        start |= (long long)x << (4 * x);
        end |= (long long)(goal[x] - 1) << (4 * x);
    }
    static long long a[200000], aw[200000], b[200000], bw[200000];
    int na = spread(start, t, cards, 0, 1, half, a, aw);
    int nb = spread(end, t, cards, n - 1, -1, n - half, b, bw);
    int best = -1, j = 0;
    long long total = 0;
    for (int i = 0; i < na; i++) {
        long long code = a[i] / 32;
        while (j < nb && b[j] / 32 < code) j++;
        if (j == nb || b[j] / 32 != code) continue;
        int need = a[i] % 32 + b[j] % 32;
        if (best < 0 || need < best) {
            best = need;
            total = 0;
        }
        if (need == best) total += aw[i] * bw[j];
    }
    *ways = total;
    return best;
}

int main(void) {
    int n, t;
    if (scanf("%d %d", &n, &t) != 2) return 0;
    int goal[12];
    static int cards[22][12];
    for (int x = 0; x < t; x++) scanf("%d", &goal[x]);
    for (int i = 0; i < n; i++)
        for (int x = 0; x < t; x++) scanf("%d", &cards[i][x]);
    long long ways;
    int best = fewest_cards(n, t, goal, cards, &ways);
    if (best < 0) puts("-1");
    else printf("%d %lld\n", best, ways);
    return 0;
}
