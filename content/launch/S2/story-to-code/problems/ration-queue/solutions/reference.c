#include <stdio.h>

static long long arrive[50000], finish[50000];

/* One counter. A person starts at their arrival time or when the counter is
   free, whichever is later, and finishes s minutes after starting.
   Finish times can reach about 5 * 10^13, so every time is a long long. */
void finish_times(const long long *arrive, int n, long long s, long long *finish) {
    long long free_at = 0;
    for (int i = 0; i < n; i++) {
        long long start = arrive[i] > free_at ? arrive[i] : free_at;
        finish[i] = start + s;
        free_at = finish[i];
    }
}

/* The wait is the time in the queue before the counter starts on you. */
long long longest_wait(const long long *arrive, const long long *finish, int n, long long s) {
    long long best = 0;
    for (int i = 0; i < n; i++) {
        long long wait = finish[i] - arrive[i] - s;
        if (wait > best) best = wait;
    }
    return best;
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
