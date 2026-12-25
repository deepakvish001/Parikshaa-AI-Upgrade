#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int left, right; } Range;
static int by_left(const void* a, const void* b) {
    const Range* x = (const Range*)a;
    const Range* y = (const Range*)b;
    return (x->left > y->left) - (x->left < y->left);
}

int certain_places(int n, const int* t, const int* e) {
    Range* r = (Range*)malloc(sizeof(Range) * n);
    for (int i = 0; i < n; i++) {
        r[i].left = t[i] - e[i];
        r[i].right = t[i] + e[i];
    }
    qsort(r, n, sizeof(Range), by_left);
    int total = 0, reach = -1000000000;
    for (int i = 0; i < n; i++) {
        if (reach < r[i].left && (i + 1 == n || r[i + 1].left > r[i].right)) total++;
        if (r[i].right > reach) reach = r[i].right;
    }
    free(r);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* t = (int*)malloc(sizeof(int) * n);
    int* e = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d %d", &t[i], &e[i]);
    printf("%d\n", certain_places(n, t, e));
    free(t);
    free(e);
    return 0;
}
