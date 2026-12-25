#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SIZEW (1 << 17)

/* writes the answer of every event of type 3 into taken[] and unused[], returns how many */
int pack_crates(int q, const int* kinds, const long long* values, long long* taken_out, long long* unused) {
    static long long cnt[SIZEW + 1], tot[SIZEW + 1];
    int answers = 0;
    for (int e = 0; e < q; e++) {
        long long x = values[e];
        if (kinds[e] != 3) {
            int step = kinds[e] == 1 ? 1 : -1;
            for (int i = (int)x; i <= SIZEW; i += i & -i) {
                cnt[i] += step;
                tot[i] += step * x;
            }
            continue;
        }
        long long room = x, taken = 0;
        while (1) {
            long long k = 0, s = 0;
            for (int i = room < SIZEW ? (int)room : SIZEW; i > 0; i &= i - 1) {
                k += cnt[i];
                s += tot[i];
            }
            if (k == 0) break;
            if (s <= room) {
                taken += k;
                room -= s;
                break;
            }
            long long need = s - room, below = 0, total = 0;
            int pos = 0;
            for (int half = SIZEW; half > 0; half >>= 1) {
                if (pos + half <= SIZEW && total + tot[pos + half] < need) {
                    pos += half;
                    total += tot[pos];
                    below += cnt[pos];
                }
            }
            long long w = pos + 1;
            long long left = (need - total + w - 1) / w;
            taken += k - below - left;
            room -= s - total - left * w;
        }
        taken_out[answers] = taken;
        unused[answers] = room;
        answers++;
    }
    return answers;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int* kinds = (int*)calloc(q, sizeof(int));
    long long* values = (long long*)calloc(q, sizeof(long long));
    long long* taken = (long long*)calloc(q, sizeof(long long));
    long long* unused = (long long*)calloc(q, sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%d %lld", &kinds[i], &values[i]);
    int m = pack_crates(q, kinds, values, taken, unused);
    for (int i = 0; i < m; i++) printf("%lld %lld\n", taken[i], unused[i]);
    free(kinds), free(values), free(taken), free(unused);
    return 0;
}
