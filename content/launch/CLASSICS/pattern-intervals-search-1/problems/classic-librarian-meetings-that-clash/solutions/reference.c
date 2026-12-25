#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int start, end, id;
} Meeting;

static int by_start(const void* a, const void* b) {
    const Meeting* x = (const Meeting*)a;
    const Meeting* y = (const Meeting*)b;
    if (x->start != y->start) return x->start - y->start;
    if (x->end != y->end) return x->end - y->end;
    return x->id - y->id;
}

/* Writes the two diary numbers to *first and *second, or 0 and 0. */
void first_clash(int n, const int* start, const int* end, int* first, int* second) {
    Meeting* m = (Meeting*)malloc(n * sizeof(Meeting));
    for (int i = 0; i < n; i++) {
        m[i].start = start[i];
        m[i].end = end[i];
        m[i].id = i + 1;
    }
    qsort(m, n, sizeof(Meeting), by_start);
    *first = 0;
    *second = 0;
    for (int k = 1; k < n; k++) {
        if (m[k].start < m[k - 1].end) {
            *first = m[k - 1].id;
            *second = m[k].id;
            break;
        }
    }
    free(m);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* start = (int*)malloc(n * sizeof(int));
    int* end = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &start[i], &end[i]);
    int first, second;
    first_clash(n, start, end, &first, &second);
    printf("%d %d\n", first, second);
    free(start);
    free(end);
    return 0;
}
