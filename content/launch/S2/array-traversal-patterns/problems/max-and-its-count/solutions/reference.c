#include <stdio.h>

static int a[100000];

struct max_count {
    int value;
    int count;
};

/* Start from box 0: it is the best so far and has been seen once.
   A new best starts its count again at 1; an equal value adds 1. */
struct max_count max_and_its_count(const int *a, int n) {
    struct max_count r;
    r.value = a[0];
    r.count = 1;
    for (int i = 1; i < n; i++) {
        if (a[i] > r.value) {
            r.value = a[i];
            r.count = 1;
        } else if (a[i] == r.value) {
            r.count++;
        }
    }
    return r;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    struct max_count r = max_and_its_count(a, n);
    printf("%d %d\n", r.value, r.count);
    return 0;
}
