#include <stdio.h>

static int a[100000];

struct run_info {
    int length;
    int value;
};

/* Return the length of the longest block of equal neighbours, and its value.
   On a tie, use the block that comes first. */
struct run_info longest_same_run(const int *a, int n) {
    struct run_info best;
    best.length = 0;
    best.value = 0;
    /* TODO: your code here */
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
