#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define LOW (-1000000000000000000LL)
static long long up[70000], down[70000], best[70000];

static long long bigger(long long a, long long b) {
    return a > b ? a : b;
}

static void pull(int v) {
    int a = 2 * v, b = a + 1;
    up[v] = bigger(up[a], up[b]);
    down[v] = bigger(down[a], down[b]);
    best[v] = bigger(bigger(best[a], best[b]), up[a] + down[b]);
}
/* events: q rows of {type, a, b, d}. Writes the type 2 answers into out and returns how many. */
int best_deals(int n, int c, const int* send, const int* receive, int q, const int* events, long long* out) {
    int size = 1, count = 0;
    while (size < n) size *= 2;
    for (int v = 0; v < 2 * size; v++) up[v] = down[v] = best[v] = LOW;
    for (int i = 0; i < n; i++) {
        up[size + i] = send[i] + (long long)c * i;
        down[size + i] = receive[i] - (long long)c * i;
    }
    for (int v = size - 1; v > 0; v--) pull(v);
    for (int t = 0; t < q; t++) {
        const int* e = events + 4 * t;
        if (e[0] == 1) {
            int i = e[1] - 1, v = size + i;
            up[v] = e[2] + (long long)c * i;
            down[v] = e[3] - (long long)c * i;
            for (v /= 2; v > 0; v /= 2) pull(v);
            continue;
        }
        int left[64], right[64], a = 0, b = 0;
        for (int lo = size + e[1] - 1, hi = size + e[2]; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) left[a++] = lo++;
            if (hi & 1) right[b++] = --hi;
        }
        while (b > 0) left[a++] = right[--b];
        long long sender = LOW, deal = LOW;
        for (int k = 0; k < a; k++) {
            int v = left[k];
            deal = bigger(bigger(deal, best[v]), sender + down[v]);
            sender = bigger(sender, up[v]);
        }
        out[count++] = deal;
    }
    return count;
}

int main(void) {
    int n, q, c;
    if (scanf("%d %d %d", &n, &q, &c) != 3) return 0;
    int* send = (int*)malloc(n * sizeof(int));
    int* receive = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &send[i]);
    for (int i = 0; i < n; i++) scanf("%d", &receive[i]);
    int* events = (int*)malloc(4 * q * sizeof(int));
    for (int i = 0; i < 4 * q; i++) scanf("%d", &events[i]);
    long long* out = (long long*)malloc(q * sizeof(long long));
    int count = best_deals(n, c, send, receive, q, events, out);
    for (int i = 0; i < count; i++) printf("%lld\n", out[i]);
    return 0;
}
