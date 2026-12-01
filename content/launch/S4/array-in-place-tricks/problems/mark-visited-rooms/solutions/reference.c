#include <stdio.h>
#include <stdlib.h>

static int a[100001];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* a[r] is the note in room r (1-based). Its sign marks a visited room. */
    for (int r = 1; r <= n; r++) scanf("%d", &a[r]);
    int r = 1, count = 0;
    while (a[r] > 0) {
        int cur = r;
        a[cur] = -a[cur]; /* mark visited */
        count++;
        r = abs(a[cur]); /* the note is negative now */
    }
    printf("%d %d\n", count, r);
    return 0;
}
