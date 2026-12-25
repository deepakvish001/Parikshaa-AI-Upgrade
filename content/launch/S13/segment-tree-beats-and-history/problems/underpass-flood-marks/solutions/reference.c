#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long* top;
static long long* second;
static long long* marks;
static long long* big;
static long long* rest;
static int* many;
static int* fresh;

static void pull(int x) {
    int a = 2 * x, b = 2 * x + 1;
    marks[x] = marks[a] + marks[b];
    if (top[a] < top[b]) {
        a = 2 * x + 1;
        b = 2 * x;
    }
    top[x] = top[a];
    many[x] = many[a];
    long long other = top[b];
    if (top[a] == top[b]) {
        many[x] += many[b];
        other = second[b];
    }
    second[x] = second[a] > other ? second[a] : other;
}

/* g for the largest group of block x, o for all others, e new marks for the largest group. */
static void shift(int x, long long g, long long o, int e) {
    top[x] += g;
    second[x] += o;
    marks[x] += (long long)e * many[x];
    big[x] += g;
    rest[x] += o;
    fresh[x] += e;
}

static void push(int x) {
    int a = 2 * x, b = 2 * x + 1;
    long long p = top[a], q = top[b];
    if (p >= q) shift(a, big[x], rest[x], fresh[x]);
    else shift(a, rest[x], rest[x], 0);
    if (q >= p) shift(b, big[x], rest[x], fresh[x]);
    else shift(b, rest[x], rest[x], 0);
    big[x] = 0;
    rest[x] = 0;
    fresh[x] = 0;
}

static void change(int x, int lo, int hi, int l, int r, int v) {
    if (l <= lo && hi <= r) {
        if (top[x] + v <= 0) {
            shift(x, v, v, 0);
            return;
        }
        if (second[x] + v < 0) {
            shift(x, -top[x], v, 1);
            return;
        }
    }
    push(x);
    int mid = (lo + hi) >> 1;
    if (l <= mid) change(2 * x, lo, mid, l, r, v);
    if (r > mid) change(2 * x + 1, mid + 1, hi, l, r, v);
    pull(x);
}

static long long ask(int x, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) return marks[x];
    push(x);
    int mid = (lo + hi) >> 1;
    long long answer = 0;
    if (l <= mid) answer += ask(2 * x, lo, mid, l, r);
    if (r > mid) answer += ask(2 * x + 1, mid + 1, hi, l, r);
    return answer;
}

/* gaps: n digits. Each event is {1, l, r, v} or {2, l, r, 0}. Return the answers. Put their number into *answers. */
long long* flood_marks(int n, const char* gaps, int q, int (*events)[4], int* answers) {
    int size = 1;
    while (size < n) size *= 2;
    top = calloc(2 * size, sizeof(long long));
    for (int i = 0; i < 2 * size; i++) top[i] = -1000000000000000LL;
    second = calloc(2 * size, sizeof(long long));
    for (int i = 0; i < 2 * size; i++) second[i] = -1000000000000000LL;
    marks = calloc(2 * size, sizeof(long long));
    big = calloc(2 * size, sizeof(long long));
    rest = calloc(2 * size, sizeof(long long));
    many = calloc(2 * size, sizeof(int));
    fresh = calloc(2 * size, sizeof(int));
    for (int i = 0; i < n; i++) {
        top[size + i] = -(gaps[i] - '0');
        many[size + i] = 1;
    }
    for (int x = size - 1; x > 0; x--) pull(x);
    long long* out = calloc(q, sizeof(long long));
    int used = 0;
    for (int e = 0; e < q; e++) {
        int l = events[e][1], r = events[e][2];
        if (events[e][0] == 1) change(1, 1, size, l, r, events[e][3]);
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
        if (events[i][0] == 1) scanf("%d", &events[i][3]);
    }
    int answers;
    long long* out = flood_marks(n, gaps, q, events, &answers);
    for (int i = 0; i < answers; i++) printf("%lld\n", out[i]);
    return 0;
}
