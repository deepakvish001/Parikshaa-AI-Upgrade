#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// wallet_open, wallet_pay, wallet_close and wallet_bal return the balance to print, or a negative code:
// -1 UNKNOWN, -2 EXISTS, -3 LOW. wallet_open returns 0 when it works.
// add the data you need

long long wallet_open(int id, long long x) {
    // TODO: your code here
    return 0;
}

long long wallet_pay(int id, long long x) {
    // TODO: your code here
    return 0;
}

long long wallet_close(int id) {
    // TODO: your code here
    return 0;
}

long long wallet_bal(int id) {
    // TODO: your code here
    return 0;
}

/* returns the number of open wallets */
long long wallet_bonus(long long v) {
    // TODO: your code here
    return 0;
}

/* puts the wallets raised in *count and the money added in *sum */
void wallet_floor(long long f, long long *count, long long *sum) {
    // TODO: your code here
    *count = 0;
    *sum = 0;
}

long long wallet_total(void) {
    // TODO: your code here
    return 0;
}

static void show(long long r) {
    if (r == -1) puts("UNKNOWN");
    else if (r == -2) puts("EXISTS");
    else if (r == -3) puts("LOW");
    else printf("%lld\n", r);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int id = 1; id <= n; id++) { /* the wallets that are already open */
        long long x;
        if (scanf("%lld", &x) != 1) return 0;
        wallet_open(id, x);
    }
    while (q--) {
        char op[8];
        long long a, x;
        if (scanf("%7s", op) != 1) return 0;
        if (op[0] == 'T') {
            printf("%lld\n", wallet_total());
            continue;
        }
        if (scanf("%lld", &a) != 1) return 0;
        if (op[0] == 'B' && op[1] == 'O') {
            printf("%lld\n", wallet_bonus(a));
        } else if (op[0] == 'F') {
            long long count, sum;
            wallet_floor(a, &count, &sum);
            printf("%lld %lld\n", count, sum);
        } else if (op[0] == 'O') {
            if (scanf("%lld", &x) != 1) return 0;
            long long r = wallet_open((int)a, x);
            if (r == 0) puts("OK");
            else show(r);
        } else if (op[0] == 'P') {
            if (scanf("%lld", &x) != 1) return 0;
            show(wallet_pay((int)a, x));
        } else if (op[0] == 'C') {
            show(wallet_close((int)a));
        } else {
            show(wallet_bal((int)a));
        }
    }
    return 0;
}
