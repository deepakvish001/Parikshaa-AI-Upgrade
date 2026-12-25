#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int leaves;
static int height;
static int* colour;
static int* step;
static int* turn;
static long long* own;
static long long* c0;
static long long* c1;
static long long* c2;
static long long* debt;
static long long* d0;
static long long* d1;
static long long* d2;

/* Turns all signals of block x by k steps. A start of colour 0, 1, 2 adds a, b, c to the debt. */
static void turnBlock(int x, int k, long long a, long long b, long long c) {
    long long p = c0[x], q = c1[x], r = c2[x];
    debt[x] += p * a + q * b + r * c;
    if (x >= leaves) {
        int i = x - leaves;
        own[i] += colour[i] == 0 ? a : colour[i] == 1 ? b : c;
        colour[i] = (colour[i] + k) % 3;
    }
    int s = turn[x];
    if (s == 0) {
        d0[x] += a;
        d1[x] += b;
        d2[x] += c;
    } else if (s == 1) {
        d0[x] += b;
        d1[x] += c;
        d2[x] += a;
    } else {
        d0[x] += c;
        d1[x] += a;
        d2[x] += b;
    }
    if (k == 1) {
        c0[x] = r;
        c1[x] = p;
        c2[x] = q;
    } else if (k == 2) {
        c0[x] = q;
        c1[x] = r;
        c2[x] = p;
    }
    turn[x] = (s + k) % 3;
}

static void pull(int x) {
    c0[x] = c0[2 * x] + c0[2 * x + 1];
    c1[x] = c1[2 * x] + c1[2 * x + 1];
    c2[x] = c2[2 * x] + c2[2 * x + 1];
    debt[x] = debt[2 * x] + debt[2 * x + 1];
}

static void pushPath(int leaf) {
    for (int h = height; h > 0; h--) {
        int x = leaf >> h;
        turnBlock(2 * x, turn[x], d0[x], d1[x], d2[x]);
        turnBlock(2 * x + 1, turn[x], d0[x], d1[x], d2[x]);
        turn[x] = 0;
        d0[x] = 0;
        d1[x] = 0;
        d2[x] = 0;
    }
}

/* Signal i is a start if its colour differs from that of signal i - 1. */
static void setStep(int i, int value, int t) {
    int change = (value != 0 ? 1 : 0) - (step[i] != 0 ? 1 : 0), x = leaves + i;
    step[i] = value;
    if (colour[i] == 0) c0[x] += change;
    if (colour[i] == 2) c2[x] += change;
    if (colour[i] == 1) {
        c1[x] += change;
        debt[x] += (long long)change * t;
    }
}

/* lights: "R", "G" or "Y" of signals 1..n. Each event is {1, t, l, r, k} or {2, t, l, r, 0}. Return the answers. Put their number into *answers. */
long long* green_waves(int n, const char* lights, int q, int (*events)[5], int* answers) {
    leaves = 2;
    height = 1;
    while (leaves < n + 2) {
        leaves *= 2;
        height++;
    }
    colour = calloc(leaves, sizeof(int));
    step = calloc(leaves, sizeof(int));
    for (int i = 0; i < leaves; i++) step[i] = 1;
    own = calloc(leaves, sizeof(long long));
    turn = calloc(2 * leaves, sizeof(int));
    c0 = calloc(2 * leaves, sizeof(long long));
    c1 = calloc(2 * leaves, sizeof(long long));
    c2 = calloc(2 * leaves, sizeof(long long));
    debt = calloc(2 * leaves, sizeof(long long));
    d0 = calloc(2 * leaves, sizeof(long long));
    d1 = calloc(2 * leaves, sizeof(long long));
    d2 = calloc(2 * leaves, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        colour[i] = lights[i - 1] == 'R' ? 0 : lights[i - 1] == 'G' ? 1 : 2;
        if (i > 1) step[i] = (colour[i] - colour[i - 1] + 3) % 3;
        if (step[i] != 0 && colour[i] == 0) c0[leaves + i] = 1;
        if (step[i] != 0 && colour[i] == 1) c1[leaves + i] = 1;
        if (step[i] != 0 && colour[i] == 2) c2[leaves + i] = 1;
    }
    for (int x = leaves - 1; x > 0; x--) pull(x);
    long long* out = calloc(q, sizeof(long long));
    int used = 0;
    for (int e = 0; e < q; e++) {
        int t = events[e][1], l = events[e][2], r = events[e][3];
        int a = leaves + l, b = leaves + r + 1;
        pushPath(a);
        pushPath(b);
        if (events[e][0] == 1) {
            int k = events[e][4];
            if (l > 1) setStep(l, (step[l] + k) % 3, t);
            if (r < n) setStep(r + 1, (step[r + 1] - k + 3) % 3, t);
            int one = k == 1 ? t : 0, two = k == 1 ? 0 : t;
            turnBlock(a, k, one, -t, two);
            while (a > 1) {
                if ((a ^ b) != 1 && a != b) {
                    if (a % 2 == 0) turnBlock(a + 1, k, one, -t, two);
                    if (b % 2 == 1) turnBlock(b - 1, k, one, -t, two);
                }
                a >>= 1;
                b >>= 1;
                pull(a);
                pull(b);
            }
        } else {
            long long green = colour[l] == 1 ? 1 : 0;
            long long late = own[l];
            while ((a ^ b) != 1) {
                if (a % 2 == 0) {
                    green += c1[a + 1];
                    late += debt[a + 1];
                }
                if (b % 2 == 1) {
                    green += c1[b - 1];
                    late += debt[b - 1];
                }
                a >>= 1;
                b >>= 1;
            }
            out[used++] = green * t - late;
        }
    }
    *answers = used;
    return out;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    char* lights = malloc(n + 1);
    if (scanf("%s", lights) != 1) return 0;
    int (*events)[5] = calloc(q, sizeof(*events));
    for (int i = 0; i < q; i++) {
        for (int j = 0; j < 4; j++) scanf("%d", &events[i][j]);
        if (events[i][0] == 1) scanf("%d", &events[i][4]);
    }
    int answers;
    long long* out = green_waves(n, lights, q, events, &answers);
    for (int i = 0; i < answers; i++) printf("%lld\n", out[i]);
    return 0;
}
