#include <stdio.h>

static int first;  /* 1 until the first reading of the line is printed */

/* Print n, n - k, n - 2k, ... (separated by single spaces) while the value is
   above 0, using recursion. */
void count_down(long long n, long long k) {
    /* TODO: your code here */
    return;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, k;
        scanf("%lld %lld", &n, &k);
        first = 1;
        count_down(n, k);
        putchar('\n');
    }
    return 0;
}
