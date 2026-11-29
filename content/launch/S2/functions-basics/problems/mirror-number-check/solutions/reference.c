#include <stdio.h>

/* Take digits off the end of n one by one and put them on the end of rev.
   rev can reach about 10^10, so it must be long long. */
long long reverse_number(long long n) {
    long long rev = 0;
    while (n > 0) {
        long long digit = n % 10;
        rev = rev * 10 + digit;
        n /= 10;
    }
    return rev;
}

/* A mirror number reads the same both ways: its reverse is itself. */
int is_mirror(long long n) {
    return reverse_number(n) == n;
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
