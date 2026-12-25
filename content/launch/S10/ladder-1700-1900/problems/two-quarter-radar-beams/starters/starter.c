#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long x, y, w;
} Ray;

static int half(const Ray* a) { return a->y < 0 || (a->y == 0 && a->x < 0); }

static int order(const void* p, const void* q) {
    const Ray *a = p, *b = q;
    if (half(a) != half(b)) return half(a) - half(b);
    long long cross = a->x * b->y - a->y * b->x;
    return (cross < 0) - (cross > 0);
}

/* May reorder planes. */
long long best_two_beams(int n, Ray* planes) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
