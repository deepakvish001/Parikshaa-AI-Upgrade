#include <stdio.h>

/* Turn a day number into its name: 0 is Monday, 6 is Sunday. */
const char *day_name(int d) {
    if (d == 0) return "Monday";
    if (d == 1) return "Tuesday";
    if (d == 2) return "Wednesday";
    if (d == 3) return "Thursday";
    if (d == 4) return "Friday";
    if (d == 5) return "Saturday";
    return "Sunday";
}

/* Every 7 days the week comes back to the same day, so only k % 7 matters.
   k can be up to 10^18, so it must be long long. */
int day_after(int d, long long k) {
    int step = (int) (k % 7);
    int target = (d + step) % 7;
    return target;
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
