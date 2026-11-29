#include <stdio.h>

static int a[100000];

struct run_info {
    int length;
    int value;
};

/* cur is the length of the block that ends at box i. A box equal to the one before
   makes the block longer; any other box starts a new block of length 1.
   Comparing at every step means the last block is checked too, and strict > keeps the first block on a tie. */
struct run_info longest_same_run(const int *a, int n) {
    struct run_info best;
    best.length = 1;
    best.value = a[0];
    int cur = 1;
    for (int i = 1; i < n; i++) {
        if (a[i] == a[i - 1]) {
            cur++;
        } else {
            cur = 1;
        }
        if (cur > best.length) {
            best.length = cur;
            best.value = a[i];
        }
    }
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    struct run_info r = longest_same_run(a, n);
    printf("%d %d\n", r.length, r.value);
    return 0;
}
