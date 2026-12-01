#include <stdio.h>
#include <string.h>

/* The rack: an array a of size cap, and sz = how many plates are on it.
   The top plate is a[sz - 1]. */
int a[100000];
int sz = 0, cap = 0;

int push_plate(int x) {
    if (sz == cap) return 0;
    a[sz] = x;
    sz++;
    return 1;
}

int pop_plate(void) {
    if (sz == 0) return -1;
    sz--;
    return a[sz];
}

int top_plate(void) {
    if (sz == 0) return -1;
    return a[sz - 1];
}

int main(void) {
    int q;
    if (scanf("%d %d", &cap, &q) != 2) return 0;
    char cmd[8];
    while (q--) {
        scanf("%7s", cmd);
        if (strcmp(cmd, "put") == 0) {
            int x;
            scanf("%d", &x);
            puts(push_plate(x) ? "OK" : "FULL");
        } else {
            int got = strcmp(cmd, "take") == 0 ? pop_plate() : top_plate();
            if (got == -1) puts("EMPTY");
            else printf("%d\n", got);
        }
    }
    return 0;
}
