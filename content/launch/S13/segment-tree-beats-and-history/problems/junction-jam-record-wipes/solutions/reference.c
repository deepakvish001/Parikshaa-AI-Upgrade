#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long cur[1 << 19], best[1 << 19], total[1 << 19], high[1 << 19];
static int wiped[1 << 19];

static long long larger(long long a, long long b) { return a > b ? a : b; }

static void apply(int x, long long add, long long top, int wipe) {
    if (wipe) {
        best[x] = cur[x] + top;
        high[x] = total[x] + top;
        wiped[x] = 1;
    } else {
        best[x] = larger(best[x], cur[x] + top);
        high[x] = larger(high[x], total[x] + top);
    }
    cur[x] += add;
    total[x] += add;
}

static void push(int x) {
    apply(2 * x, total[x], high[x], wiped[x]);
    apply(2 * x + 1, total[x], high[x], wiped[x]);
    total[x] = high[x] = 0;
    wiped[x] = 0;
}

static void update(int x, int lo, int hi, int l, int r, long long add, int wipe) {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
        apply(x, add, larger(add, 0), wipe);
        return;
    }
    push(x);
    int mid = (lo + hi) / 2;
    update(2 * x, lo, mid, l, r, add, wipe);
    update(2 * x + 1, mid + 1, hi, l, r, add, wipe);
    cur[x] = larger(cur[2 * x], cur[2 * x + 1]);
    best[x] = larger(best[2 * x], best[2 * x + 1]);
}

static long long ask(int x, int lo, int hi, int l, int r) {
    if (r < lo || hi < l) return -4000000000000000000LL;
    if (l <= lo && hi <= r) return best[x];
    push(x);
    int mid = (lo + hi) / 2;
    return larger(ask(2 * x, lo, mid, l, r), ask(2 * x + 1, mid + 1, hi, l, r));
}

/* events[i] is {1, l, r, v}, {2, l, r, 0} or {3, l, r, 0}. Writes the answers to out, returns how many. */
int jam_records(int n, const int* score, int q, int (*events)[4], long long* out) {
    int size = 1, asked = 0;
    while (size < n) size *= 2;
    for (int i = 0; i < size; i++) cur[size + i] = i < n ? score[i] : -1000000000000000000LL;
    for (int x = size - 1; x > 0; x--) cur[x] = larger(cur[2 * x], cur[2 * x + 1]);
    memcpy(best, cur, sizeof(cur));
    for (int i = 0; i < q; i++) {
        int kind = events[i][0], l = events[i][1], r = events[i][2];
        if (kind == 1) update(1, 1, size, l, r, events[i][3], 0);
        else if (kind == 2) update(1, 1, size, l, r, 0, 1);
        else out[asked++] = ask(1, 1, size, l, r);
    }
    return asked;
}

int main(void) {
    int n, k, q;
    if (scanf("%d %d %d", &n, &k, &q) != 3) return 0;
    int* score = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &score[i]);
    for (int i = k; i < n; i++) score[i] = score[i - k];
    int (*events)[4] = calloc(q, sizeof(*events));
    for (int i = 0; i < q; i++) {
        scanf("%d %d %d", &events[i][0], &events[i][1], &events[i][2]);
        if (events[i][0] == 1) scanf("%d", &events[i][3]);
    }
    long long* out = (long long*)malloc(q * sizeof(long long));
    int asked = jam_records(n, score, q, events, out);
    for (int i = 0; i < asked; i++) printf("%lld\n", out[i]);
    free(score);
    free(events);
    free(out);
    return 0;
}
