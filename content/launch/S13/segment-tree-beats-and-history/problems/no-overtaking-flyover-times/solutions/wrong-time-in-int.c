#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int* length;
static int* ordered;
static long long* first;
static long long* last;
static long long* total;
static long long* put;
static long long* more;

static void assign(int x, long long v) {
    first[x] = v;
    last[x] = v;
    put[x] = v;
    total[x] = v * length[x];
    ordered[x] = 1;
    more[x] = 0;
}

static void add(int x, long long v) {
    first[x] += v;
    last[x] += v;
    total[x] += (int)(v * length[x]);
    more[x] += v;
}

static void push(int x) {
    if (put[x] >= 0) {
        assign(2 * x, put[x]);
        assign(2 * x + 1, put[x]);
        put[x] = -1;
    }
    if (more[x] > 0) {
        add(2 * x, more[x]);
        add(2 * x + 1, more[x]);
        more[x] = 0;
    }
}

static void pull(int x) {
    int a = 2 * x, b = 2 * x + 1;
    first[x] = first[a];
    last[x] = last[b];
    total[x] = total[a] + total[b];
    ordered[x] = ordered[a] == 1 && ordered[b] == 1 && last[a] <= first[b] ? 1 : 0;
}

/* slow: the latest time before this block. Returns the latest time after it. */
static long long follow(int x, int lo, int hi, int l, int r, long long slow) {
    if (l <= lo && hi <= r && ordered[x] == 1) {
        if (slow <= first[x]) return last[x];
        if (slow >= last[x]) {
            assign(x, slow);
            return slow;
        }
    }
    push(x);
    int mid = (lo + hi) >> 1;
    if (l <= mid) slow = follow(2 * x, lo, mid, l, r, slow);
    if (r > mid) slow = follow(2 * x + 1, mid + 1, hi, l, r, slow);
    pull(x);
    return slow;
}

static void delay(int x, int lo, int hi, int l, int r, int v) {
    if (l <= lo && hi <= r) {
        add(x, v);
        return;
    }
    push(x);
    int mid = (lo + hi) >> 1;
    if (l <= mid) delay(2 * x, lo, mid, l, r, v);
    if (r > mid) delay(2 * x + 1, mid + 1, hi, l, r, v);
    pull(x);
}

static long long ask(int x, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) return total[x];
    push(x);
    int mid = (lo + hi) >> 1;
    long long answer = 0;
    if (l <= mid) answer += ask(2 * x, lo, mid, l, r);
    if (r > mid) answer += ask(2 * x + 1, mid + 1, hi, l, r);
    return answer;
}

/* gaps: n digits. Each event is {1, l, r, 0}, {2, l, r, v} or {3, l, r, 0}. Return the answers. Put their number into *answers. */
long long* exit_times(int n, const char* gaps, int q, int (*events)[4], int* answers) {
    int size = 1;
    while (size < n) size *= 2;
    length = calloc(2 * size, sizeof(int));
    for (int i = 0; i < 2 * size; i++) length[i] = 1;
    ordered = calloc(2 * size, sizeof(int));
    for (int i = 0; i < 2 * size; i++) ordered[i] = 1;
    first = calloc(2 * size, sizeof(long long));
    last = calloc(2 * size, sizeof(long long));
    total = calloc(2 * size, sizeof(long long));
    put = calloc(2 * size, sizeof(long long));
    for (int i = 0; i < 2 * size; i++) put[i] = -1;
    more = calloc(2 * size, sizeof(long long));
    int now = 0;
    for (int i = 0; i < size; i++) {
        if (i < n) now += (gaps[i] - '0');
        first[size + i] = now;
        last[size + i] = now;
        total[size + i] = now;
    }
    for (int x = size - 1; x > 0; x--) {
        length[x] = 2 * length[2 * x];
        pull(x);
    }
    long long* out = calloc(q, sizeof(long long));
    int used = 0;
    for (int e = 0; e < q; e++) {
        int l = events[e][1], r = events[e][2];
        if (events[e][0] == 1) follow(1, 1, size, l, r, -1);
        else if (events[e][0] == 2) delay(1, 1, size, l, r, events[e][3]);
        else out[used++] = ask(1, 1, size, l, r);
    }
    *answers = used;
    return out;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    char* gaps = malloc(n + 1);
    if (scanf("%s", gaps) != 1) return 0;
    int (*events)[4] = calloc(q, sizeof(*events));
    for (int i = 0; i < q; i++) {
        for (int j = 0; j < 3; j++) scanf("%d", &events[i][j]);
        if (events[i][0] == 2) scanf("%d", &events[i][3]);
    }
    int answers;
    long long* out = exit_times(n, gaps, q, events, &answers);
    for (int i = 0; i < answers; i++) printf("%lld\n", out[i]);
    return 0;
}
