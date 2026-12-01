#include <stdio.h>
#include <string.h>

/* d holds m digits. Changes d into the next arrangement in dictionary order and
   returns 1, or returns 0 (d unchanged) if d is already the largest. */
int next_perm(char *d, int m) {
    int p = m - 2;
    while (p >= 0 && d[p] >= d[p + 1]) p--;
    if (p < 0) return 0;
    int q = m - 1;
    while (d[q] <= d[p]) q--;
    char tmp = d[p];
    d[p] = d[q];
    d[q] = tmp;
    for (int i = p + 1, j = m - 1; i < j; i++, j--) {
        char c = d[i];
        d[i] = d[j];
        d[j] = c;
    }
    return 1;
}

/* The smallest number bigger than n with the same digits, or -1. */
long long next_bigger(long long n) {
    char d[24];
    sprintf(d, "%lld", n);
    if (!next_perm(d, (int)strlen(d))) return -1;
    long long r = 0;
    for (int i = 0; d[i]; i++) r = r * 10 + (d[i] - '0');
    return r;
}

int main(void) {
    int t;
    long long n;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%lld", &n);
        printf("%lld\n", next_bigger(n));
    }
    return 0;
}
