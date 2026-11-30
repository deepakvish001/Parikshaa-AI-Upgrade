#include <stdio.h>

/* Return n with its digits in the opposite order, for example 1230 -> 321.
   The reverse can be bigger than an int can hold, so use long long. */
long long reverse_number(long long n) {
    /* TODO: your code here */
    return 0;
}

/* Return 1 if n reads the same both ways, else 0. Tip: use reverse_number. */
int is_mirror(long long n) {
    /* TODO: your code here */
    return 0;
}

/* One test case: read one pass number, print YES or NO. */
void solve(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return;
    printf("%s\n", is_mirror(n) ? "YES" : "NO");
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        solve();
    }
    return 0;
}
