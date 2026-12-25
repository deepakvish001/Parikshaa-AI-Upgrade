#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int first, last;
} Slip;

static int by_pages(const void* a, const void* b) {
    const Slip* x = (const Slip*)a;
    const Slip* y = (const Slip*)b;
    if (x->first != y->first) return x->first - y->first;
    return y->last - x->last;
}

/* Writes the slips that stay, by first page, to out_left and out_right. Returns how many. */
int kept_slips(int n, const int* left, const int* right, int* out_left, int* out_right) {
    Slip* slips = (Slip*)malloc(n * sizeof(Slip));
    for (int i = 0; i < n; i++) {
        slips[i].first = left[i];
        slips[i].last = right[i];
    }
    qsort(slips, n, sizeof(Slip), by_pages);
    int k = 0, far = 0;
    for (int at = 0; at < n; at++) {
        if (slips[at].last > far) {
            out_left[k] = slips[at].first;
            out_right[k] = slips[at].last;
            k++;
            far = slips[at].last;
        }
    }
    free(slips);
    return k;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* left = (int*)malloc(n * sizeof(int));
    int* right = (int*)malloc(n * sizeof(int));
    int* out_left = (int*)malloc(n * sizeof(int));
    int* out_right = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &left[i], &right[i]);
    int k = kept_slips(n, left, right, out_left, out_right);
    printf("%d\n", k);
    for (int i = 0; i < k; i++) printf("%d %d\n", out_left[i], out_right[i]);
    free(left);
    free(right);
    free(out_left);
    free(out_right);
    return 0;
}
