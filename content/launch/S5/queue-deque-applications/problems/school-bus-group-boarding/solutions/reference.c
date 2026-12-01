#include <stdio.h>
#include <stdlib.h>

/* The line of groups as a queue on an array: groups[head..n-1] are still waiting. */
static long long *groups;
static int head = 0, n;

long long board_bus(long long c) {
    /* Groups board from the front while the whole front group fits; the first group that does not fit stops it. */
    long long seats = c;
    long long boarded = 0;
    while (head < n && groups[head] <= seats) {
        seats -= groups[head];
        boarded += groups[head];
        head++;
    }
    return boarded;
}

int groups_left(void) { return n - head; }

int main(void) {
    int m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    groups = (long long *)malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &groups[i]);
    for (int j = 0; j < m; j++) {
        long long c;
        scanf("%lld", &c);
        printf("%lld\n", board_bus(c));
    }
    printf("%d\n", groups_left());
    free(groups);
    return 0;
}
