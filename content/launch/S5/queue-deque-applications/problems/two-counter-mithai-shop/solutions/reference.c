#include <stdio.h>
#include <stdlib.h>

/* Each counter is a queue of finish times on an array: q[head..tail-1], first in line at head.
   Every customer joins once, so an array of n cells per counter is enough. */
static long long *q[2];
static int head[2], tail[2];

int pick_counter(long long a) {
    /* Everyone whose packing ends at time a or earlier has left before the new customer looks. */
    for (int c = 0; c < 2; c++)
        while (head[c] < tail[c] && q[c][head[c]] <= a) head[c]++;
    /* Fewer people wins; a tie goes to counter A. */
    return (tail[0] - head[0]) <= (tail[1] - head[1]) ? 0 : 1;
}

long long join_counter(int c, long long a, long long s) {
    /* Packing starts when the customer arrives or when the last person there is done, whichever is later. */
    long long start = a;
    if (head[c] < tail[c] && q[c][tail[c] - 1] > start) start = q[c][tail[c] - 1];
    long long finish = start + s;
    q[c][tail[c]++] = finish;
    return finish;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    q[0] = (long long *)malloc(sizeof(long long) * n);
    q[1] = (long long *)malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) {
        long long a, s;
        scanf("%lld %lld", &a, &s);
        int c = pick_counter(a);
        long long finish = join_counter(c, a, s);
        printf("%c %lld\n", c == 0 ? 'A' : 'B', finish);
    }
    free(q[0]);
    free(q[1]);
    return 0;
}
