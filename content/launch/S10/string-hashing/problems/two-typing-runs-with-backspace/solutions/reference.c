#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

typedef unsigned long long u64;
#define MODP ((1ULL << 61) - 1)
static u64 mulmod(u64 a, u64 b) {
    __uint128_t r = (__uint128_t)a * b;
    u64 x = (u64)(r & MODP) + (u64)(r >> 61);
    return x >= MODP ? x - MODP : x;
}
#define N 100005
static u64 pw[N], screen[N], value[N];
static int height[N], used[N], start[N], order[N], low[17][N];
static int floorOf(int l, int r) {
    int k = 31 - __builtin_clz(r - l + 2);
    int a = low[k][l - 1], b = low[k][r - (1 << k) + 1];
    return a < b ? a : b;
}
static u64 state(int d, int r) {
    int lo = start[d], hi = start[d] + used[d] - 1;
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        if (order[mid] <= r) lo = mid;
        else hi = mid - 1;
    }
    return value[order[lo]];
}

/* Query i is q[4i .. 4i+3] = l1, r1, l2, r2. Write its common length into res[i]. */
void common_starts(const char* keys, int count_, const int* q, int* res) {
    int n = (int)strlen(keys);
    u64 base = ((u64)time(NULL) * 1000003ULL + (u64)(size_t)&n) % (MODP - 1000) + 500;
    int top = 0;
    pw[0] = 1;
    for (int t = 1; t <= n; t++) {
        pw[t] = mulmod(pw[t - 1], base);
        if (keys[t - 1] != '-') {
            screen[top + 1] = (mulmod(screen[top], base) + (u64)keys[t - 1]) % MODP;
            top++;
        } else if (top > 0) {
            top--;
        }
        height[t] = top;
        value[t] = screen[top];
    }
    for (int t = 0; t <= n; t++) used[height[t]]++;
    for (int d = 1; d <= n; d++) start[d] = start[d - 1] + used[d - 1];
    memset(used, 0, sizeof(used));
    for (int t = 0; t <= n; t++) {
        int d = height[t];
        order[start[d] + used[d]++] = t;
        low[0][t] = d;
    }
    for (int k = 1; (1 << k) <= n + 1; k++)
        for (int i = 0; i + (1 << k) <= n + 1; i++) {
            int a = low[k - 1][i], b = low[k - 1][i + (1 << (k - 1))];
            low[k][i] = a < b ? a : b;
        }
    for (int i = 0; i < count_; i++) {
        int r1 = q[4 * i + 1], r2 = q[4 * i + 3];
        int m1 = floorOf(q[4 * i], r1), m2 = floorOf(q[4 * i + 2], r2);
        u64 base1 = state(m1, r1), base2 = state(m2, r2);
        int lo = 0, hi = height[r1] - m1 < height[r2] - m2 ? height[r1] - m1 : height[r2] - m2;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            u64 a = (state(m1 + mid, r1) + MODP - mulmod(base1, pw[mid])) % MODP;
            u64 b = (state(m2 + mid, r2) + MODP - mulmod(base2, pw[mid])) % MODP;
            if (a == b) lo = mid;
            else hi = mid - 1;
        }
        res[i] = lo;
    }
}

int main(void) {
    int n, count_;
    static char keys[100005];
    static int q[120005], res[30005];
    if (scanf("%d %d %100004s", &n, &count_, keys) != 3) return 0;
    for (int i = 0; i < 4 * count_; i++) scanf("%d", &q[i]);
    common_starts(keys, count_, q, res);
    for (int i = 0; i < count_; i++) printf("%d\n", res[i]);
    return 0;
}
