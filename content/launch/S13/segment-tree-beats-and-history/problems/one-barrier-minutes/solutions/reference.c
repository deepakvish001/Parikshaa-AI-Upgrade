#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int low, at_low, above, add; /* smallest count, sections at it, sections one above */
    long long slow, time_low, time_above;
} Block;

static Block b[1 << 19];

static void pull(int x) {
    Block* u = &b[x];
    u->slow = b[2 * x].slow + b[2 * x + 1].slow;
    u->low = b[2 * x].low < b[2 * x + 1].low ? b[2 * x].low : b[2 * x + 1].low;
    u->at_low = u->above = 0;
    for (int c = 2 * x; c <= 2 * x + 1; c++) {
        if (b[c].low == u->low) {
            u->at_low += b[c].at_low;
            u->above += b[c].above;
        } else if (b[c].low == u->low + 1) {
            u->above += b[c].at_low;
        }
    }
}

static void apply(int x, long long low_time, long long above_time, int change) {
    Block* u = &b[x];
    u->slow += low_time * u->at_low + above_time * u->above;
    u->time_low += low_time;
    u->time_above += above_time;
    u->low += change;
    u->add += change;
}

static void push(int x) {
    Block* u = &b[x];
    int least = b[2 * x].low < b[2 * x + 1].low ? b[2 * x].low : b[2 * x + 1].low;
    for (int c = 2 * x; c <= 2 * x + 1; c++) {
        int shift = b[c].low - least;
        if (shift == 0) apply(c, u->time_low, u->time_above, u->add);
        else if (shift == 1) apply(c, u->time_above, 0, u->add);
        else apply(c, 0, 0, u->add);
    }
    u->time_low = u->time_above = 0;
    u->add = 0;
}

static void update(int x, int lo, int hi, int l, int r, int change) {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
        apply(x, 0, 0, change);
        return;
    }
    push(x);
    int mid = (lo + hi) / 2;
    update(2 * x, lo, mid, l, r, change);
    update(2 * x + 1, mid + 1, hi, l, r, change);
    pull(x);
}

static long long ask(int x, int lo, int hi, int l, int r) {
    if (r < lo || hi < l) return 0;
    if (l <= lo && hi <= r) return b[x].slow;
    push(x);
    int mid = (lo + hi) / 2;
    return ask(2 * x, lo, mid, l, r) + ask(2 * x + 1, mid + 1, hi, l, r);
}

/* events[i] is {1, t, l, r}, {2, t, k, 0} or {3, t, l, r}. Writes the answers to out, returns how many. */
int slow_minutes(int n, int q, int (*events)[4], long long* out) {
    int size = 1, asked = 0, now = 0;
    while (size < n) size *= 2;
    for (int i = 0; i < size; i++) {
        if (i < n) b[size + i].at_low = 1;
        else b[size + i].low = 1000000000;
    }
    for (int x = size - 1; x > 0; x--) pull(x);
    for (int i = 0; i < q; i++) {
        const int* e = events[i];
        long long passed = e[1] - now;
        now = e[1];
        if (b[1].low == 1) apply(1, passed, 0, 0);
        else if (b[1].low == 0) apply(1, 0, passed, 0);
        if (e[0] == 1) update(1, 1, size, e[2], e[3], 1);
        else if (e[0] == 2) update(1, 1, size, events[e[2] - 1][2], events[e[2] - 1][3], -1);
        else out[asked++] = ask(1, 1, size, e[2], e[3]);
    }
    return asked;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int (*events)[4] = calloc(q, sizeof(*events));
    for (int i = 0; i < q; i++) {
        scanf("%d %d %d", &events[i][0], &events[i][1], &events[i][2]);
        if (events[i][0] != 2) scanf("%d", &events[i][3]);
    }
    long long* out = (long long*)malloc(q * sizeof(long long));
    int asked = slow_minutes(n, q, events, out);
    for (int i = 0; i < asked; i++) printf("%lld\n", out[i]);
    free(events);
    free(out);
    return 0;
}
