#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int hidden[2];
static int used = 0, limit_q = 0;

int ask(int l, int r, int bit) {
    if (++used > limit_q) {
        puts("Too many questions");
        exit(0);
    }
    int odd = 0;
    for (int i = 0; i < 2; i++) {
        int x = hidden[i];
        if (l <= x && x <= r && (bit < 0 || (x >> bit & 1))) odd ^= 1;
    }
    return odd;
}

void find_pair(int n, int* p, int* q) {
    /* TODO: your code here */
    *p = 0;
    *q = 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, p, q;
        if (scanf("%d %d %d", &n, &hidden[0], &hidden[1]) != 3) return 0;
        used = 0;
        limit_q = 2 * (32 - __builtin_clz(n));
        find_pair(n, &p, &q);
        printf("%d %d\n", p, q);
    }
    return 0;
}
