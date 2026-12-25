#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* Meera walks from position 0, Kabir from position L. Returns the smallest total walk. */
long long fewest_steps(int n, int L, const int* p) {
    int* marks = (int*)malloc((n + 2) * sizeof(int));
    for (int i = 0; i < n; i++) marks[i] = p[i];
    marks[n] = 0;
    marks[n + 1] = L;
    qsort(marks, n + 2, sizeof(int), by_value);
    int widest = 0;
    for (int i = 1; i < n + 2; i++) {
        int gap = marks[i] - marks[i - 1];
        if (gap > widest) widest = gap;
    }
    free(marks);
    return 2LL * (L - widest);
}

static int rooms[80005];

int main(void) {
    int n, L;
    if (scanf("%d %d", &n, &L) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &rooms[i]);
    printf("%lld\n", fewest_steps(n, L, rooms));
    return 0;
}
