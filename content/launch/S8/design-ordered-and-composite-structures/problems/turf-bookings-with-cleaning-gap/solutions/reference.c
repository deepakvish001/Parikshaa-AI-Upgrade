#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int gap, size;
    int starts[40005], ends[40005];
} Diary;

Diary* diary_new(int gap) {
    Diary* d = (Diary*)calloc(1, sizeof(Diary));
    d->gap = gap;
    return d;
}

static int first_at_or_after(Diary* d, int start) {
    int lo = 0, hi = d->size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (d->starts[mid] < start) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int book(Diary* d, int start, int end) {
    int at = first_at_or_after(d, start);
    if (at < d->size && end + d->gap > d->starts[at]) return 0;
    if (at > 0 && d->ends[at - 1] + d->gap > start) return 0;
    memmove(d->starts + at + 1, d->starts + at, (d->size - at) * sizeof(int));
    memmove(d->ends + at + 1, d->ends + at, (d->size - at) * sizeof(int));
    d->starts[at] = start;
    d->ends[at] = end;
    d->size++;
    return 1;
}

int cancel(Diary* d, int start) {
    int at = first_at_or_after(d, start);
    if (at == d->size || d->starts[at] != start) return 0;
    memmove(d->starts + at, d->starts + at + 1, (d->size - at - 1) * sizeof(int));
    memmove(d->ends + at, d->ends + at + 1, (d->size - at - 1) * sizeof(int));
    d->size--;
    return 1;
}

int main(void) {
    int q, gap, start, end;
    char op;
    if (scanf("%d %d", &q, &gap) != 2) return 0;
    Diary* d = diary_new(gap);
    while (q-- && scanf(" %c %d", &op, &start) == 2) {
        if (op == 'C') printf("%d\n", cancel(d, start));
        else if (scanf("%d", &end) == 1) printf("%d\n", book(d, start, end));
    }
    return 0;
}
