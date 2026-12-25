#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no classes: the wallet is this state and the functions below; each writes its reply into out. */
// TODO: your state here

static void wallet_open(int u, char *out) {
    out[0] = '\0';
}

static void wallet_add(int u, long long a, char *out) {
    out[0] = '\0';
}

static void wallet_gift(int u, long long a, char *out) {
    out[0] = '\0';
}

static void wallet_pay(int p, int u, long long a, char *out) {
    out[0] = '\0';
}

static void wallet_refund(int p, long long a, char *out) {
    out[0] = '\0';
}

static void wallet_send(int u, int v, long long a, char *out) {
    out[0] = '\0';
}

static void wallet_balance(int u, char *out) {
    out[0] = '\0';
}

int main(void) {
    int q, u, v, p;
    long long a;
    char cmd[16], out[64];
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        if (scanf("%15s", cmd) != 1) return 0;
        if (!strcmp(cmd, "OPEN")) { if (scanf("%d", &u) != 1) return 0; wallet_open(u, out); }
        else if (!strcmp(cmd, "ADD")) { if (scanf("%d %lld", &u, &a) != 2) return 0; wallet_add(u, a, out); }
        else if (!strcmp(cmd, "GIFT")) { if (scanf("%d %lld", &u, &a) != 2) return 0; wallet_gift(u, a, out); }
        else if (!strcmp(cmd, "PAY")) { if (scanf("%d %d %lld", &p, &u, &a) != 3) return 0; wallet_pay(p, u, a, out); }
        else if (!strcmp(cmd, "REFUND")) { if (scanf("%d %lld", &p, &a) != 2) return 0; wallet_refund(p, a, out); }
        else if (!strcmp(cmd, "SEND")) { if (scanf("%d %d %lld", &u, &v, &a) != 3) return 0; wallet_send(u, v, a, out); }
        else { if (scanf("%d", &u) != 1) return 0; wallet_balance(u, out); }
        puts(out);
    }
    return 0;
}
