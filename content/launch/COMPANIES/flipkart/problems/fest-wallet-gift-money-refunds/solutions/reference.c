#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no classes: the wallet is this state and the functions below; each writes its reply into out. */
#define LIMIT 100005
static int opened[LIMIT];
static long long cash[LIMIT], gift_money[LIMIT];
static int payer[LIMIT];
static long long paid_cash[LIMIT], paid_gift[LIMIT];

static void wallet_open(int u, char *out) {
    if (opened[u]) { strcpy(out, "ERR USER_EXISTS"); return; }
    opened[u] = 1;
    strcpy(out, "OK");
}

static void wallet_add(int u, long long a, char *out) {
    if (!opened[u]) { strcpy(out, "ERR NO_USER"); return; }
    cash[u] += a;
    strcpy(out, "OK");
}

static void wallet_gift(int u, long long a, char *out) {
    if (!opened[u]) { strcpy(out, "ERR NO_USER"); return; }
    gift_money[u] += a;
    strcpy(out, "OK");
}

static void wallet_pay(int p, int u, long long a, char *out) {
    if (payer[p]) { strcpy(out, "ERR PAYMENT_EXISTS"); return; }
    if (!opened[u]) { strcpy(out, "ERR NO_USER"); return; }
    if (cash[u] + gift_money[u] < a) { strcpy(out, "ERR LOW_BALANCE"); return; }
    long long g = a < gift_money[u] ? a : gift_money[u], c = a - g;
    cash[u] -= c;
    gift_money[u] -= g;
    payer[p] = u;
    paid_cash[p] = c;
    paid_gift[p] = g;
    sprintf(out, "OK %lld %lld", g, c);
}

static void wallet_refund(int p, long long a, char *out) {
    if (!payer[p]) { strcpy(out, "ERR NO_PAYMENT"); return; }
    if (a > paid_cash[p] + paid_gift[p]) { strcpy(out, "ERR TOO_MUCH"); return; }
    long long c = a < paid_cash[p] ? a : paid_cash[p], g = a - c;
    paid_cash[p] -= c;
    paid_gift[p] -= g;
    cash[payer[p]] += c;
    gift_money[payer[p]] += g;
    sprintf(out, "OK %lld %lld", g, c);
}

static void wallet_send(int u, int v, long long a, char *out) {
    if (!opened[u] || !opened[v]) { strcpy(out, "ERR NO_USER"); return; }
    if (u == v) { strcpy(out, "ERR SAME_USER"); return; }
    if (cash[u] < a) { strcpy(out, "ERR LOW_BALANCE"); return; }
    cash[u] -= a;
    cash[v] += a;
    strcpy(out, "OK");
}

static void wallet_balance(int u, char *out) {
    if (!opened[u]) { strcpy(out, "ERR NO_USER"); return; }
    sprintf(out, "%lld %lld", cash[u], gift_money[u]);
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
