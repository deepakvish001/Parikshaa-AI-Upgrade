#include <stdio.h>

/* Return the name of day number d: 0 is "Monday", 1 is "Tuesday", ..., 6 is "Sunday". */
const char *day_name(int d) {
    /* TODO: your code here */
    return "";
}

/* Return the day number (0 to 6) that comes k days after day d.
   k can be up to 10^18, so it is a long long. */
int day_after(int d, long long k) {
    /* TODO: your code here */
    return 0;
}

/* One test case: read today's day number and k, print the name of the day after k days. */
void solve(void) {
    int d;
    long long k;
    if (scanf("%d %lld", &d, &k) != 2) return;
    printf("%s\n", day_name(day_after(d, k)));
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        solve();
    }
    return 0;
}
