#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long* grow;
static long long* fix;
static long long* wake;
static long long* last;
static long long* small;
static long long* second;
static long long* above;
static int* many;
static int* live;

/* The sum of a block with one common last cleaning, and the minute when it stops being a straight line. */
static void refresh(int x) {
    if (live[x] == 1) {
        grow[x] = many[x];
        fix[x] = above[x] - (int)(many[x] * last[x]);
        wake[x] = last[x] + second[x];
    } else {
        grow[x] = 0;
        fix[x] = above[x] + (many[x] > 0 ? many[x] * small[x] : 0);
        wake[x] = last[x] + small[x];
    }
}

static void pull(int x) {
    int a = 2 * x, b = 2 * x + 1;
    if (last[a] < 0 || last[a] != last[b]) {
        last[x] = -1;
        grow[x] = grow[a] + grow[b];
        fix[x] = fix[a] + fix[b];
        wake[x] = wake[a] < wake[b] ? wake[a] : wake[b];
        return;
    }
    long long p = live[a] == 1 ? -1 : small[a], q = live[b] == 1 ? -1 : small[b];
    if (p > q) {
        a = 2 * x + 1;
        b = 2 * x;
        long long keep = p;
        p = q;
        q = keep;
    }
    last[x] = last[a];
    small[x] = small[a];
    live[x] = live[a];
    many[x] = many[a];
    above[x] = above[a] + above[b];
    if (p == q) {
        many[x] += many[b];
        q = second[b];
    } else if (many[b] > 0) {
        above[x] += many[b] * q;
    }
    second[x] = second[a] < q ? second[a] : q;
    refresh(x);
}

static void push(int x) {
    if (last[x] < 0) return;
    int a = 2 * x, b = 2 * x + 1;
    long long p = live[a] == 1 ? -1 : small[a], q = live[b] == 1 ? -1 : small[b];
    if (p <= q) {
        small[a] = small[x];
        live[a] = live[x];
    }
    if (q <= p) {
        small[b] = small[x];
        live[b] = live[x];
    }
    last[a] = last[x];
    last[b] = last[x];
    refresh(a);
    refresh(b);
}

static void advance(int x, int now) {
    if (last[x] >= 0 && last[x] + second[x] > now) {
        live[x] = 1;
        refresh(x);
        return;
    }
    push(x);
    if (wake[2 * x] <= now) advance(2 * x, now);
    if (wake[2 * x + 1] <= now) advance(2 * x + 1, now);
    pull(x);
}

static void clean(int x, int lo, int hi, int l, int r, int now) {
    if (l <= lo && hi <= r && last[x] >= 0) {
        if (live[x] == 1) {
            live[x] = 0;
            small[x] = now - last[x];
        }
        last[x] = now;
        refresh(x);
        return;
    }
    push(x);
    int mid = (lo + hi) >> 1;
    if (l <= mid) clean(2 * x, lo, mid, l, r, now);
    if (r > mid) clean(2 * x + 1, mid + 1, hi, l, r, now);
    pull(x);
}

static long long ask(int x, int lo, int hi, int l, int r, int now) {
    if (l <= lo && hi <= r) return grow[x] * now + fix[x];
    push(x);
    int mid = (lo + hi) >> 1;
    long long answer = 0;
    if (l <= mid) answer += ask(2 * x, lo, mid, l, r, now);
    if (r > mid) answer += ask(2 * x + 1, mid + 1, hi, l, r, now);
    return answer;
}

/* old: n digits. Each event is {1, t, l, r} or {2, t, l, r}. Return the answers. Put their number into *answers. */
long long* dry_spells(int n, const char* old, int q, int (*events)[4], int* answers) {
    int size = 1;
    while (size < n) size *= 2;
    grow = calloc(2 * size, sizeof(long long));
    fix = calloc(2 * size, sizeof(long long));
    wake = calloc(2 * size, sizeof(long long));
    for (int i = 0; i < 2 * size; i++) wake[i] = 1000000000000000LL;
    last = calloc(2 * size, sizeof(long long));
    small = calloc(2 * size, sizeof(long long));
    for (int i = 0; i < 2 * size; i++) small[i] = 1000000000000000LL;
    second = calloc(2 * size, sizeof(long long));
    for (int i = 0; i < 2 * size; i++) second[i] = 1000000000000000LL;
    above = calloc(2 * size, sizeof(long long));
    many = calloc(2 * size, sizeof(int));
    live = calloc(2 * size, sizeof(int));
    for (int i = 0; i < n; i++) {
        small[size + i] = (old[i] - '0');
        many[size + i] = 1;
        refresh(size + i);
    }
    for (int x = size - 1; x > 0; x--) pull(x);
    long long* out = calloc(q, sizeof(long long));
    int used = 0;
    for (int e = 0; e < q; e++) {
        int now = events[e][1], l = events[e][2], r = events[e][3];
        if (wake[1] <= now) advance(1, now);
        if (events[e][0] == 1) clean(1, 1, size, l, r, now);
        else out[used++] = ask(1, 1, size, l, r, now);
    }
    *answers = used;
    return out;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    char* old = malloc(n + 1);
    if (scanf("%s", old) != 1) return 0;
    int (*events)[4] = calloc(q, sizeof(*events));
    for (int i = 0; i < q; i++) {
        for (int j = 0; j < 4; j++) scanf("%d", &events[i][j]);
    }
    int answers;
    long long* out = dry_spells(n, old, q, events, &answers);
    for (int i = 0; i < answers; i++) printf("%lld\n", out[i]);
    return 0;
}
