#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int kind;
    int i;
    long long value; /* v for kind 1, t for kind 2 */
} Call;

#define SLOTS (1 << 18)
static long long keys[SLOTS];
static int counts[SLOTS];

/* the slot of this score; scores are positive, so 0 marks a free slot */
static int slot_of(long long score) {
    unsigned long long h = (unsigned long long)score * 11400714819323198485ULL;
    int at = (int)(h >> 46);
    while (keys[at] != 0 && keys[at] != score) at = (at + 1) & (SLOTS - 1);
    return at;
}

static void change(long long score, int by) {
    int at = slot_of(score);
    keys[at] = score;
    counts[at] += by;
}

/* i starts from 1. Writes the answers of kind 2 into out and returns how many there are. */
int pair_counts(int n, const int* red, int m, const int* blue, int q, const Call* calls, int* out) {
    long long* score = (long long*)malloc(m * sizeof(long long));
    for (int i = 0; i < m; i++) {
        score[i] = blue[i];
        change(score[i], 1);
    }
    int answers = 0;
    for (int c = 0; c < q; c++) {
        if (calls[c].kind == 1) {
            int i = calls[c].i - 1;
            change(score[i], -1);
            score[i] += calls[c].value;
            change(score[i], 1);
        } else {
            int total = 0;
            for (int j = 0; j < n; j++) {
                long long need = calls[c].value - red[j];
                if (need > 0) total += counts[slot_of(need)];
            }
            out[answers++] = total;
        }
    }
    free(score);
    return answers;
}

static int red_score[1005], blue_score[30005], result[20005];
static Call call_list[20005];

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &red_score[i]);
    for (int i = 0; i < m; i++) scanf("%d", &blue_score[i]);
    for (int c = 0; c < q; c++) {
        scanf("%d", &call_list[c].kind);
        if (call_list[c].kind == 1) scanf("%d", &call_list[c].i);
        scanf("%lld", &call_list[c].value);
    }
    int answers = pair_counts(n, red_score, m, blue_score, q, call_list, result);
    for (int a = 0; a < answers; a++) printf("%d\n", result[a]);
    return 0;
}
