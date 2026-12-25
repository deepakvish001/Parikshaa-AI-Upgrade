#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SIDE 161
#define MID 80

static void add(long long* after, int v, int h, long long ways) {
    after[(v + MID) * SIDE + h + MID] += ways;
}

static long long upto(long long n) {
    static long long loose[SIDE * SIDE], after[SIDE * SIDE];
    if (n <= 0) return 0;
    memset(loose, 0, sizeof(loose));
    int value = 0, held = 0;
    char text[24];
    sprintf(text, "%lld", n);
    for (int i = 0; text[i]; i++) {
        int b = text[i] - '0';
        memset(after, 0, sizeof(after));
        for (int s = 0; s < SIDE * SIDE; s++) {
            if (!loose[s]) continue;
            int v = s / SIDE - MID, h = s % SIDE - MID;
            for (int d = 0; d < 10; d++) add(after, d - (v < h ? v : h), v - d, loose[s]);
        }
        if (i == 0) {
            for (int d = 1; d < b; d++) add(after, d, -d, 1);
            value = b;
            held = -b;
        } else {
            int low = value < held ? value : held;
            for (int d = 1; d < 10; d++) add(after, d, -d, 1);
            for (int d = 0; d < b; d++) add(after, d - low, value - d, 1);
            held = value - b;
            value = b - low;
        }
        memcpy(loose, after, sizeof(loose));
    }
    long long wins = value > 0;
    for (int s = 0; s < SIDE * SIDE; s++)
        if (s / SIDE - MID > 0) wins += loose[s];
    return wins;
}
/* Count tickets l..r on which the first player finishes ahead. */
long long count_starter_wins(long long l, long long r) {
    return upto(r) - upto(l - 1);
}

int main(void) {
    long long l, r;
    if (scanf("%lld %lld", &l, &r) != 2) return 0;
    printf("%lld\n", count_starter_wins(l, r));
    return 0;
}
