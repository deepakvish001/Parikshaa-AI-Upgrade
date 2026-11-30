#include <stdio.h>

/* Return the fare for a ride of km kilometres:
   first 2 km: flat 30; km 3 to 10: 15 each; every km after 10: 12 each. */
long long fare(long long km) {
    /* TODO: your code here */
    return 0;
}

/* One test case: read one ride, print its fare. */
void solve(void) {
    long long km;
    if (scanf("%lld", &km) != 1) return;
    printf("%lld\n", fare(km));
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        solve();
    }
    return 0;
}
