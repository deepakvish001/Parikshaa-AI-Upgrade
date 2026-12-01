#include <stdio.h>

static int p[100005], st[100005];
static char moves[200005];

/* Coaches 1..n arrive in order. 'I' moves the next arriving coach into the siding (a stack);
   'O' moves the coach at the open end out to the departure line. p[0..n-1] is the order the
   coaches must leave in. Fills moves and returns 1, or returns 0 if it is impossible. */
int siding_moves(int n) {
    int sz = 0, m = 0, j = 0;
    for (int i = 1; i <= n; i++) {
        st[sz++] = i;
        moves[m++] = 'I';
        while (sz > 0 && st[sz - 1] == p[j]) {
            sz--;
            moves[m++] = 'O';
            j++;
        }
    }
    moves[m] = '\0';
    return sz == 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &p[i]);
        if (siding_moves(n)) puts(moves);
        else puts("NO");
    }
    return 0;
}
