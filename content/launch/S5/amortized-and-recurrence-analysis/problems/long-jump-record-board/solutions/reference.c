#include <stdio.h>
#include <stdlib.h>

/* The record board is a stack on an array of size n: board[0..top-1], the top is the newest entry. */
int *board;
int top = 0;

/* Remove every entry on top that is not longer than h, write h on top,
   and return how many entries were removed. */
int add_jump(int h) {
    int removed = 0;
    while (top > 0 && board[top - 1] <= h) {
        top--;
        removed++;
    }
    board[top++] = h;
    return removed;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    board = malloc(sizeof(int) * (n + 1));
    long long total = 0;
    int most = 0;
    for (int i = 0; i < n; i++) {
        int h;
        scanf("%d", &h);
        int r = add_jump(h);
        total += r;
        if (r > most) most = r;
    }
    printf("%lld %d %d\n", total, most, top);
    return 0;
}
