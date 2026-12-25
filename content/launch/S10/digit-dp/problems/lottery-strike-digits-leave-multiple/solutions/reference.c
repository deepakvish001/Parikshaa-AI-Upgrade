#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Count tickets 1..n from which a positive multiple of k can be kept. */
long long count_lucky(long long n, int k) {
    static int ids[1 << 16], masks[1 << 16], moves[1 << 16][10];
    static long long loose[1 << 16], after[1 << 16];
    int full = (1 << k) - 1;
    memset(ids, -1, sizeof(ids));
    ids[0] = 0;
    int count = 1;
    for (int i = 0; i < count; i++) {
        int mask = masks[i], tens = 0;
        for (int r = 0; r < k; r++)
            if (mask >> r & 1) tens |= 1 << (10 * r % k);
        for (int d = 0; d < 10; d++) {
            int shift = d % k;
            int grown = mask | (((tens << shift) | (tens >> (k - shift))) & full);
            if (d) grown |= 1 << shift;
            if (grown & 1) {
                moves[i][d] = -1;
                continue;
            }
            if (ids[grown] < 0) {
                ids[grown] = count;
                masks[count++] = grown;
            }
            moves[i][d] = ids[grown];
        }
    }
    char text[24];
    sprintf(text, "%lld", n);
    int tight = 0;
    for (char* ch = text; *ch; ch++) {
        memset(after, 0, count * sizeof(long long));
        for (int s = 0; s < count; s++)
            if (loose[s])
                for (int d = 0; d < 10; d++)
                    if (moves[s][d] >= 0) after[moves[s][d]] += loose[s];
        if (tight >= 0) {
            for (int d = 0; d < *ch - '0'; d++)
                if (moves[tight][d] >= 0) after[moves[tight][d]]++;
            tight = moves[tight][*ch - '0'];
        }
        memcpy(loose, after, count * sizeof(long long));
    }
    long long losers = tight >= 0;
    for (int s = 0; s < count; s++) losers += loose[s];
    return n + 1 - losers;
}

int main(void) {
    long long n;
    int k;
    if (scanf("%lld %d", &n, &k) != 2) return 0;
    printf("%lld\n", count_lucky(n, k));
    return 0;
}
