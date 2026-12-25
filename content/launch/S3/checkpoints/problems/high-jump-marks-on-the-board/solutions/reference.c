#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of marks written and stores the last mark in *last_mark. */
int board_marks(int n, long long d, const long long* jumps, long long* last_mark) {
    int written = 1;
    long long mark = jumps[0];
    for (int i = 1; i < n; i++) {
        if (jumps[i] - mark >= d) {
            mark = jumps[i];
            written++;
        }
    }
    *last_mark = mark;
    return written;
}

int main(void) {
    int n;
    long long d;
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    long long* jumps = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &jumps[i]);
    long long mark;
    int written = board_marks(n, d, jumps, &mark);
    printf("%d %lld\n", written, mark);
    free(jumps);
    return 0;
}
