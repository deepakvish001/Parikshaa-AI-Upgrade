#include <stdio.h>
#include <stdlib.h>

typedef struct { int rating, id; } Pick;

static Pick picks[50000];

static int cmp_pick(const void* a, const void* b) {
    const Pick* x = (const Pick*)a;
    const Pick* y = (const Pick*)b;
    if (x->rating != y->rating) return (x->rating > y->rating) - (x->rating < y->rating);
    return (x->id > y->id) - (x->id < y->id);
}

int main(void) {
    int n, r, k;
    if (scanf("%d %d %d", &n, &r, &k) != 3) return 0;
    int lo = r + 100, hi = r + 200; /* the practice band, both ends included */
    int cnt = 0;
    for (int j = 0; j < n; j++) {
        int pid, rating, solved;
        scanf("%d %d %d", &pid, &rating, &solved);
        if (solved == 0 && lo <= rating && rating <= hi) {
            picks[cnt].rating = rating;
            picks[cnt].id = pid;
            cnt++;
        }
    }
    /* Sort all candidates by (rating, id) first; only then take the first k. */
    qsort(picks, cnt, sizeof(Pick), cmp_pick);
    int shown = k < cnt ? k : cnt;
    for (int j = 0; j < shown; j++) printf("%d %d\n", picks[j].id, picks[j].rating);
    if (shown == 0) printf("none\n");
    return 0;
}
