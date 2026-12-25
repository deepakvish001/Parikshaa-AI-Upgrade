#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// wallet_open, wallet_pay, wallet_close and wallet_bal return the balance to print, or a negative code:
// -1 UNKNOWN, -2 EXISTS, -3 LOW. wallet_open returns 0 when it works.
static int where[200005]; /* group + 1, or 0 when the wallet is closed */
static int up[250005], heap[250005], low[250005];
static long long value[250005], size_of[250005];
static int groups = 0, heaped = 0;
static long long extra = 0, money = 0, opened = 0;

static int make_group(long long v, long long s) {
    int g = groups++;
    up[g] = g;
    value[g] = v;
    size_of[g] = s;
    int at = heaped++;
    while (at > 0 && value[heap[(at - 1) / 2]] > v) {
        heap[at] = heap[(at - 1) / 2];
        at = (at - 1) / 2;
    }
    heap[at] = g;
    return g;
}

static int pop_group(void) {
    int top = heap[0], last = heap[--heaped], at = 0;
    while (2 * at + 1 < heaped) {
        int c = 2 * at + 1;
        if (c + 1 < heaped && value[heap[c + 1]] < value[heap[c]]) c++;
        if (value[heap[c]] >= value[last]) break;
        heap[at] = heap[c];
        at = c;
    }
    heap[at] = last;
    return top;
}

static int group_of(int id) {
    int g = where[id] - 1;
    while (up[g] != g) {
        up[g] = up[up[g]];
        g = up[g];
    }
    where[id] = g + 1;
    return g;
}

long long wallet_open(int id, long long x) {
    if (where[id]) return -2;
    where[id] = make_group(x - extra, 1) + 1;
    opened++;
    money += x;
    return 0;
}

long long wallet_pay(int id, long long x) {
    if (!where[id]) return -1;
    int g = group_of(id);
    long long now = value[g] + extra + x;
    if (now < 0) return -3;
    size_of[g]--;
    where[id] = make_group(now - extra, 1) + 1;
    money += x;
    return now;
}

long long wallet_close(int id) {
    if (!where[id]) return -1;
    int g = group_of(id);
    long long now = value[g] + extra;
    size_of[g]--;
    where[id] = 0;
    opened--;
    money -= now;
    return now;
}

long long wallet_bal(int id) {
    if (!where[id]) return -1;
    return value[group_of(id)] + extra;
}

/* returns the number of open wallets */
long long wallet_bonus(long long v) {
    extra += v;
    money += v * opened;
    return opened;
}

/* puts the wallets raised in *count and the money added in *sum */
void wallet_floor(long long f, long long *count, long long *sum) {
    long long target = f - extra, raised = 0, added = 0;
    int n = 0;
    while (heaped > 0 && value[heap[0]] < target) {
        int g = pop_group();
        low[n++] = g;
        raised += size_of[g];
        added += size_of[g] * (target - value[g]);
    }
    if (raised) {
        int fresh = make_group(target, raised);
        for (int i = 0; i < n; i++) up[low[i]] = fresh;
    }
    money += added;
    *count = raised;
    *sum = added;
}

long long wallet_total(void) {
    return money;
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
