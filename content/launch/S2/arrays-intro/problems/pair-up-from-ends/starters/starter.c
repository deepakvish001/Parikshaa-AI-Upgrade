#include <stdio.h>

static int a[50000];

/* Print the first with the last, the second with the second-last, and so on, one pair per line.
   If n is odd, print the middle one alone on the last line. */
void print_pairs(const int *a, int n) {
    /* TODO: your code here */
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    print_pairs(a, n);
    return 0;
}
