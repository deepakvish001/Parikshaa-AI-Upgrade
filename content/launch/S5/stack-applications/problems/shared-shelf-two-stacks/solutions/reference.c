#include <stdio.h>
#include <string.h>

/* One shelf: an array a of cap slots shared by two stacks.
   Aman's books (side 0) fill a[0], a[1], ... from the left; his top book is a[sa - 1].
   Bilal's books (side 1) fill a[cap-1], a[cap-2], ... from the right; his top is a[cap - sb]. */
static int a[100000];
static int cap = 0, sa = 0, sb = 0;

int put_book(int side, int x) {
    if (sa + sb == cap) return 0;
    if (side == 0) a[sa++] = x;
    else a[cap - 1 - sb++] = x;
    return 1;
}

int take_book(int side) {
    if ((side == 0 ? sa : sb) == 0) return -1;
    if (side == 0) return a[--sa];
    sb--;
    return a[cap - 1 - sb];
}

int main(void) {
    int q;
    if (scanf("%d %d", &cap, &q) != 2) return 0;
    char cmd[8], who[4];
    while (q--) {
        scanf("%7s %3s", cmd, who);
        int side = (who[0] == 'A') ? 0 : 1;
        if (strcmp(cmd, "put") == 0) {
            int x;
            scanf("%d", &x);
            puts(put_book(side, x) ? "OK" : "FULL");
        } else {
            int x = take_book(side);
            if (x == -1) puts("EMPTY");
            else printf("%d\n", x);
        }
    }
    return 0;
}
