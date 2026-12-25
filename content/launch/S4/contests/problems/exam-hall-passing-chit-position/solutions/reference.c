#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* dirs[i] is the choice of seat i + 1. Return the seat, or 0. */
int where_is_chit(int n, int s, long long t, const char* dirs) {
    int at = s - 1;
    while (t > 0) {
        int to = at + (dirs[at] == 'R' ? 1 : -1);
        if (to < 0 || to >= n) return 0;
        if (dirs[to] != dirs[at]) return (t % 2 ? to : at) + 1;
        at = to;
        t--;
    }
    return at + 1;
}

static char row[100005];

int main(void) {
    int n, s;
    long long t;
    if (scanf("%d %d %lld %100000s", &n, &s, &t, row) != 4) return 0;
    printf("%d\n", where_is_chit(n, s, t, row));
    return 0;
}
