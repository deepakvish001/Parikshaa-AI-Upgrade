#include <stdio.h>
#include <stdlib.h>

static int *tmp; /* one shared buffer for every merge */

/* Sort order[lo..hi] (roll positions) by marks, highest first. Equal marks keep their input order. */
void merge_sort_by_marks(int *order, const int *marks, int lo, int hi) {
    if (lo >= hi) return;
    int mid = lo + (hi - lo) / 2;
    merge_sort_by_marks(order, marks, lo, mid);
    merge_sort_by_marks(order, marks, mid + 1, hi);
    int i = lo, j = mid + 1, w = lo;
    while (i <= mid && j <= hi) {
        /* >= : on equal marks the left student goes first, so the sort is stable. */
        if (marks[order[i]] >= marks[order[j]]) tmp[w++] = order[i++];
        else tmp[w++] = order[j++];
    }
    while (i <= mid) tmp[w++] = order[i++];
    while (j <= hi) tmp[w++] = order[j++];
    for (w = lo; w <= hi; w++) order[w] = tmp[w];
}

/* order[p] is the input position of the student who is now at position p. */
int count_moved(const int *order, int n) {
    int moved = 0;
    for (int p = 0; p < n; p++)
        if (order[p] != p) moved++;
    return moved;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char (*names)[12] = malloc(sizeof(*names) * n);
    int *marks = malloc(sizeof(int) * n);
    int *order = malloc(sizeof(int) * n);
    tmp = malloc(sizeof(int) * n);
    for (int q = 0; q < n; q++) {
        scanf("%11s %d", names[q], &marks[q]);
        order[q] = q;
    }
    merge_sort_by_marks(order, marks, 0, n - 1);
    for (int p = 0; p < n; p++) printf("%s\n", names[order[p]]);
    printf("%d\n", count_moved(order, n));
    free(names);
    free(marks);
    free(order);
    free(tmp);
    return 0;
}
