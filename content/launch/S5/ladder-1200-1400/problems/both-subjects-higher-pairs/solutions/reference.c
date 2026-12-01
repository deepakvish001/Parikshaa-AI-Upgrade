#include <stdio.h>
#include <stdlib.h>

typedef struct { int m, s; } Mark;

static int by_maths_then_science_down(const void* a, const void* b) {
    const Mark *x = a, *y = b;
    if (x->m != y->m) return (x->m > y->m) - (x->m < y->m);
    return (x->s < y->s) - (x->s > y->s); /* science high to low */
}

/* Sorts s[lo..hi) ascending; returns the pairs i < j with s[i] < s[j]. */
long long count_pairs(int* s, int* tmp, int lo, int hi) {
    if (hi - lo <= 1) return 0;
    int mid = (lo + hi) / 2;
    long long total = count_pairs(s, tmp, lo, mid) + count_pairs(s, tmp, mid, hi);
    int i = lo, j = mid, k = lo;
    while (i < mid && j < hi) {
        if (s[i] < s[j]) tmp[k++] = s[i++];
        else {
            total += i - lo;
            tmp[k++] = s[j++];
        }
    }
    while (i < mid) tmp[k++] = s[i++];
    while (j < hi) {
        total += mid - lo;
        tmp[k++] = s[j++];
    }
    for (k = lo; k < hi; k++) s[k] = tmp[k];
    return total;
}

long long higher_pairs(Mark* marks, int n) {
    qsort(marks, n, sizeof(Mark), by_maths_then_science_down);
    int* s = malloc(sizeof(int) * n);
    int* tmp = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) s[i] = marks[i].s;
    long long total = count_pairs(s, tmp, 0, n);
    free(s);
    free(tmp);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Mark* marks = malloc(sizeof(Mark) * n);
    for (int i = 0; i < n; i++) scanf("%d %d", &marks[i].m, &marks[i].s);
    printf("%lld\n", higher_pairs(marks, n));
    free(marks);
    return 0;
}
