#include <stdio.h>

static long long arrive[50000], finish[50000];

/* Fill finish with the time each person leaves the counter, in queue order. */
void finish_times(const long long *arrive, int n, long long s, long long *finish) {
    /* TODO: your code here */
}

/* Return the longest time anyone stood in the queue before being served. */
long long longest_wait(const long long *arrive, const long long *finish, int n, long long s) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    long long s;
    if (scanf("%d %lld", &n, &s) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &arrive[i]);
    finish_times(arrive, n, s, finish);
    for (int i = 0; i < n; i++) {
        if (i > 0) putchar(' ');
        printf("%lld", finish[i]);
    }
    printf("\n%lld\n", longest_wait(arrive, finish, n, s));
    return 0;
}
