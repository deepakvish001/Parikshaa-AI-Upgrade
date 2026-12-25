#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* result has n characters W, L or D. Returns the longest balanced length, or 0. */
typedef struct {
    long long total;
    int at;
} Mark;

static int by_total(const void* a, const void* b) {
    const Mark* x = (const Mark*)a;
    const Mark* y = (const Mark*)b;
    if (x->total != y->total) return x->total < y->total ? -1 : 1;
    return x->at - y->at;
}
int longest_spell(int n, int p, int q, const char* result) {
    Mark* marks = (Mark*)malloc((n + 1) * sizeof(Mark));
    long long total = 0;
    marks[0].total = 0;
    marks[0].at = 0;
    for (int i = 1; i <= n; i++) {
        if (result[i - 1] == 'W') total += q;
        else if (result[i - 1] == 'L') total -= p;
        marks[i].total = total;
        marks[i].at = i;
    }
    qsort(marks, n + 1, sizeof(Mark), by_total);
    int best = 0, start = 0;
    for (int i = 1; i <= n; i++) {
        if (marks[i].total != marks[start].total) start = i;
        else if (marks[i].at - marks[start].at > best) best = marks[i].at - marks[start].at;
    }
    free(marks);
    return best;
}

int main(void) {
    int n, p, q;
    static char result[100005];
    if (scanf("%d %d %d %s", &n, &p, &q, result) != 4) return 0;
    printf("%d\n", longest_spell(n, p, q, result));
    return 0;
}
