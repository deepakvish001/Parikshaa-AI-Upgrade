#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* your types and helpers here */
/* Returns the token thrown out, or 0 when nothing is thrown out. */
int room_put(int t, int token, int bag, int d) {
    /* TODO: your code here */
    return 0;
}

/* Returns the bag number, or 0 when the token is not there. */
int room_get(int t, int token) {
    /* TODO: your code here */
    return 0;
}

/* Returns the bag number, or 0 when the token is not there. */
int room_take(int t, int token) {
    /* TODO: your code here */
    return 0;
}

int room_count(int t) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int q, t, token, bag, d;
    char op[8];
    /* set up your room here with C shelves */
    int size;
    if (scanf("%d %d", &size, &q) != 2) return 0;
    while (q--) {
        scanf("%7s %d", op, &t);
        if (op[0] == 'C') {
            printf("%d\n", room_count(t));
            continue;
        }
        scanf("%d", &token);
        if (op[0] == 'P') {
            scanf("%d %d", &bag, &d);
            int out = room_put(t, token, bag, d);
            if (out) printf("OUT %d\n", out);
            else printf("OK\n");
        } else {
            int found = op[0] == 'G' ? room_get(t, token) : room_take(t, token);
            if (found) printf("%d\n", found);
            else printf("NONE\n");
        }
    }
    return 0;
}
