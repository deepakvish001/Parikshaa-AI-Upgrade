#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long u64;

static void set_minutes(u64* row, const int* from, const int* to) {
    for (; from < to; from++) row[*from >> 6] |= 1ULL << (*from & 63);
}

/* Line i (from 1) has the minutes minutes[start[i]] to minutes[start[i + 1] - 1]. questions[j] = {a, b, c, w, v}. */
void cleaning_starts(int T, int k, const int* start, const int* minutes, int q, int (*questions)[5], int* answers) {
    int words = (T >> 6) + 1;
    u64** ready = (u64**)calloc(k + 1, sizeof(u64*));
    for (int i = 1; i <= k; i++) {
        if (start[i + 1] - start[i] > 200) {
            ready[i] = (u64*)calloc(words, sizeof(u64));
            set_minutes(ready[i], minutes + start[i], minutes + start[i + 1]);
        }
    }
    u64* good = (u64*)calloc(words + 1, sizeof(u64));
    u64* other = (u64*)calloc(words, sizeof(u64));
    for (int j = 0; j < q; j++) {
        const int* ask = questions[j];
        memset(good, 0, (words + 1) * sizeof(u64));
        if (ready[ask[2]]) memcpy(good, ready[ask[2]], words * sizeof(u64));
        else set_minutes(good, minutes + start[ask[2]], minutes + start[ask[2] + 1]);
        for (int part = 1; part >= 0; part--) {
            int line = ask[part], wait = part == 1 ? ask[4] : ask[3];
            int wide = 1;
            while (wide <= wait) {
                int step = wide < wait + 1 - wide ? wide : wait + 1 - wide;
                int far = step >> 6, near = step & 63;
                if (near == 0) {
                    for (int i = 0; i + far < words; i++) good[i] |= good[i + far];
                } else {
                    u64 now = good[far];
                    for (int i = 0; i + far < words; i++) {
                        u64 after = good[i + far + 1];
                        good[i] |= now >> near | after << (64 - near);
                        now = after;
                    }
                }
                wide += step;
            }
            const u64* mine = ready[line];
            if (!mine) {
                memset(other, 0, words * sizeof(u64));
                set_minutes(other, minutes + start[line], minutes + start[line + 1]);
                mine = other;
            }
            for (int i = 0; i < words; i++) good[i] &= mine[i];
        }
        answers[j] = 0;
        for (int i = 0; i < words; i++) answers[j] += __builtin_popcountll(good[i]);
    }
    for (int i = 1; i <= k; i++) free(ready[i]);
    free(ready); free(good); free(other);
}

int main(void) {
    int k, T, q;
    if (scanf("%d %d %d", &k, &T, &q) != 3) return 0;
    int* start = (int*)calloc(k + 2, sizeof(int));
    int* minutes = (int*)malloc(66000 * sizeof(int));
    for (int i = 1; i <= k; i++) {
        int s;
        scanf("%d", &s);
        start[i + 1] = start[i] + s;
        for (int j = start[i]; j < start[i + 1]; j++) scanf("%d", &minutes[j]);
    }
    int (*questions)[5] = malloc((size_t)q * sizeof(*questions));
    for (int j = 0; j < q; j++) {
        for (int i = 0; i < 5; i++) scanf("%d", &questions[j][i]);
    }
    int* answers = (int*)calloc(q, sizeof(int));
    cleaning_starts(T, k, start, minutes, q, questions, answers);
    for (int j = 0; j < q; j++) printf("%d\n", answers[j]);
    free(start); free(minutes); free(questions); free(answers);
    return 0;
}
