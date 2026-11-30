#include <stdio.h>

static int a[100000];

struct max_count {
    int value;
    int count;
};

/* Return the biggest value in a, and how many times it appears. */
struct max_count max_and_its_count(const int *a, int n) {
    struct max_count r;
    r.value = 0;
    r.count = 0;
    /* TODO: your code here */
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
