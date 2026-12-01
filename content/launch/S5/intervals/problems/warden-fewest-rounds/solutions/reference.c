#include <stdio.h>
#include <stdlib.h>

typedef struct {
    long long l, r;
} Stay;

static int by_end(const void* a, const void* b) {
    const Stay* x = (const Stay*)a;
    const Stay* y = (const Stay*)b;
    if (x->r != y->r) return x->r < y->r ? -1 : 1;
    return 0;
}

/* Each student is in the hall during [l, r], both minutes included. Returns the fewest rounds. */
int fewest_rounds(Stay* students, int n) {
    qsort(students, n, sizeof(Stay), by_end);
    long long last = 0; /* minute of the latest round so far (0 means no round yet) */
    int rounds = 0;
    for (int i = 0; i < n; i++) {
        if (students[i].l <= last) continue; /* already seen at minute last */
        last = students[i].r;                 /* the latest moment that still catches this student */
        rounds++;
    }
    return rounds;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    Stay* students = (Stay*)malloc(sizeof(Stay) * 30001);
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%lld %lld", &students[i].l, &students[i].r);
        printf("%d\n", fewest_rounds(students, n));
    }
    free(students);
    return 0;
}
