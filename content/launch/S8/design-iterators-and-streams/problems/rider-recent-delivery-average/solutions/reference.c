#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int k, held, at; long long total; int* ring; } Recent;

Recent* recent_new(int k) {
    Recent* r = (Recent*)calloc(1, sizeof(Recent));
    r->k = k;
    r->ring = (int*)calloc(k, sizeof(int));
    return r;
}

long long recent_add(Recent* r, int t) {
    if (r->held == r->k) r->total -= r->ring[r->at];
    else r->held++;
    r->ring[r->at] = t;
    r->total += t;
    r->at = (r->at + 1) % r->k;
    return r->total / r->held;
}

int main(void) {
    int k, q;
    if (scanf("%d %d", &k, &q) != 2) return 0;
    Recent* r = recent_new(k);
    while (q--) {
        int t;
        scanf("%d", &t);
        printf("%lld\n", recent_add(r, t));
    }
    return 0;
}
