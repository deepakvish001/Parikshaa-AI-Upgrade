#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long x, y, rest;
} Peg;

static int by_left_angle(const void* first, const void* second) {
    const Peg* a = (const Peg*)first;
    const Peg* b = (const Peg*)second;
    long long u = a->x * b->y, v = b->x * a->y;
    if (u != v) return u < v ? -1 : 1;
    u = a->rest * b->y;
    v = b->rest * a->y;
    return u > v ? -1 : u < v ? 1 : 0;
}

/* Peg i is at (x[i], y[i]). Returns the length of the longest nest. */
int longest_nest(int n, long long L, const long long* x, const long long* y) {
    Peg* pegs = (Peg*)malloc(n * sizeof(Peg));
    Peg* tails = (Peg*)malloc(n * sizeof(Peg));
    for (int i = 0; i < n; i++) {
        pegs[i].x = x[i];
        pegs[i].y = y[i];
        pegs[i].rest = L - x[i];
    }
    qsort(pegs, n, sizeof(Peg), by_left_angle);
    int size = 0;
    for (int i = 0; i < n; i++) {
        int low = 0, high = size;
        while (low < high) {
            int mid = (low + high) / 2;
            if (tails[mid].rest * pegs[i].y < pegs[i].rest * tails[mid].y) low = mid + 1;
            else high = mid;
        }
        tails[low] = pegs[i];
        if (low == size) size++;
    }
    free(pegs);
    free(tails);
    return size;
}

int main(void) {
    int n;
    long long L;
    if (scanf("%d %lld", &n, &L) != 2) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++)
        if (scanf("%lld %lld", &x[i], &y[i]) != 2) return 0;
    printf("%d\n", longest_nest(n, L, x, y));
    free(x);
    free(y);
    return 0;
}
