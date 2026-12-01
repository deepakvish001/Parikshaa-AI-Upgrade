#include <stdio.h>

/* Crate A holds a dabbas, crate B holds b dabbas. The oldest waiting dabba is number gone + 1. */
long long a = 0, b = 0, gone = 0, moves = 0;

void carry_all(void) {
    moves += a;
    b += a;
    a = 0;
}

void add_dabbas(long long k) { a += k; }

void remove_dabbas(long long k) {
    gone += k;
    if (b < k) {
        k -= b;
        b = 0;
        carry_all();
    }
    b -= k;
}

long long peek_oldest(void) {
    if (a + b == 0) return -1;
    if (b == 0) carry_all();
    return gone + 1;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    long long best = 0;
    for (int i = 0; i < q; i++) {
        char op[4];
        if (scanf("%3s", op) != 1) return 0;
        long long before = moves;
        if (op[0] == '+' || op[0] == '-') {
            long long k;
            if (scanf("%lld", &k) != 1) return 0;
            if (op[0] == '+') add_dabbas(k);
            else remove_dabbas(k);
        } else {
            long long x = peek_oldest();
            if (x == -1) printf("EMPTY\n");
            else printf("%lld\n", x);
        }
        if (moves - before > best) best = moves - before;
    }
    printf("%lld %lld\n", moves, best);
    return 0;
}
