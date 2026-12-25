#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long Word;
#define WORDS 47
static Word row[3001][WORDS];
static int until[3001];

/* Minute i + 1: ends[i] is the last minute of a card, or 0 for a wish; its signals are signals[i][0..counts[i]-1].
   Fills answers and returns how many there are. */
int last_minutes(int n, int q, const int* ends, const int* counts, int (*signals)[9], int* answers) {
    int made = 0, words = (n >> 6) + 1;
    for (int i = 0; i < q; i++) {
        int now = i + 1, e = ends[i], last = 1000000000, wish = e == 0;
        Word left[WORDS] = {0};
        for (int j = 0; j < counts[i]; j++) left[signals[i][j] >> 6] |= 1ULL << (signals[i][j] & 63);
        int w = 0;
        while (1) {
            while (w < words && !left[w]) w++;
            if (w == words) break;
            int p = (w << 6) + __builtin_ctzll(left[w]);
            if (until[p] < now) {
                last = 0;
                if (!wish) {
                    memcpy(row[p], left, sizeof(left));
                    until[p] = e;
                }
                break;
            }
            if (!wish && until[p] < e) {
                for (int j = 0; j < words; j++) {
                    Word old = row[p][j];
                    row[p][j] = left[j];
                    left[j] = old;
                }
                int life = until[p];
                until[p] = e;
                e = life;
            }
            if (until[p] < last) last = until[p];
            for (int j = w; j < words; j++) left[j] ^= row[p][j];
        }
        if (wish) answers[made++] = last;
    }
    return made;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* ends = (int*)malloc(q * sizeof(int));
    int* counts = (int*)malloc(q * sizeof(int));
    int(*signals)[9] = malloc(q * sizeof(*signals));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) {
        int what, x;
        scanf("%d %d", &what, &x);
        ends[i] = what == 1 ? x : 0;
        counts[i] = what == 1 ? 3 : x;
        for (int j = 0; j < counts[i]; j++) scanf("%d", &signals[i][j]);
    }
    int made = last_minutes(n, q, ends, counts, signals, answers);
    for (int i = 0; i < made; i++) printf("%d\n", answers[i]);
    return 0;
}
