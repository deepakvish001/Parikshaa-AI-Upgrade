#include <stdio.h>
#include <stdlib.h>

typedef struct {
    long long p, v;
} Tractor;

static int by_position(const void* a, const void* b) {
    long long x = ((const Tractor*)a)->p, y = ((const Tractor*)b)->p;
    return (x > y) - (x < y);
}

/* Fills sizes (front convoy first) and returns the number of convoys. */
int convoys(long long D, Tractor* t, int n, int* sizes) {
    qsort(t, n, sizeof(Tractor), by_position); /* the back of the road first */
    long long* sd = malloc(sizeof(long long) * n);
    long long* sv = malloc(sizeof(long long) * n);
    int* sz = malloc(sizeof(int) * n);
    int top = 0;
    for (int i = 0; i < n; i++) {
        long long d = D - t[i].p, v = t[i].v;
        int size = 1;
        while (top > 0 && sd[top - 1] * v <= d * sv[top - 1]) { /* db/vb <= d/v */
            size += sz[top - 1];
            top--;
        }
        sd[top] = d;
        sv[top] = v;
        sz[top] = size;
        top++;
    }
    for (int i = 0; i < top; i++) sizes[i] = sz[top - 1 - i];
    free(sd);
    free(sv);
    free(sz);
    return top;
}

int main(void) {
    int n;
    long long D;
    if (scanf("%d %lld", &n, &D) != 2) return 0;
    Tractor* t = malloc(sizeof(Tractor) * n);
    for (int i = 0; i < n; i++) scanf("%lld %lld", &t[i].p, &t[i].v);
    int* sizes = malloc(sizeof(int) * n);
    int k = convoys(D, t, n, sizes);
    printf("%d\n", k);
    for (int i = 0; i < k; i++) printf(i ? " %d" : "%d", sizes[i]);
    printf("\n");
    free(t);
    free(sizes);
    return 0;
}
