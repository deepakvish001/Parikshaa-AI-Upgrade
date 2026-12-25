#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* turns[i] receives the signed steps for requests[i]. */
void wheel_turns(long long n, const long long* requests, int m, long long* turns) {
    long long at = 0;
    for (int i = 0; i < m; i++) {
        long long seat = (requests[i] % n + n) % n;
        long long d = (seat - at + n) % n;
        if (d > n - d) d -= n;
        at = seat;
        turns[i] = d;
    }
}

int main(void) {
    long long n;
    int m;
    if (scanf("%lld %d", &n, &m) != 2) return 0;
    long long* requests = (long long*)malloc(m * sizeof(long long));
    long long* turns = (long long*)malloc(m * sizeof(long long));
    for (int i = 0; i < m; i++) scanf("%lld", &requests[i]);
    wheel_turns(n, requests, m, turns);
    for (int i = 0; i < m; i++) printf("%lld ", turns[i]);
    printf("\n");
    free(requests);
    free(turns);
    return 0;
}
