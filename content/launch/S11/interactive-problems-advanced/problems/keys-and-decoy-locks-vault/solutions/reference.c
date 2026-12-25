#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int key_size[20005], lock_size[40005];
static long long used = 0, limit_q = 0;

int ask(int i, int j) {
    if (++used > limit_q) {
        puts("Too many questions");
        exit(0);
    }
    int a = key_size[i - 1], b = lock_size[j - 1];
    return (a > b) - (a < b);
}

static unsigned int state = 2463534242u;

/* Rearranges items[0..count) so that those with sign < 0 come first; returns how many. */
static int split_keys(int* keys, int count, int partner) {
    int low = 0;
    for (int i = 0; i < count; i++) {
        if (ask(keys[i], partner) < 0) {
            int t = keys[i];
            keys[i] = keys[low];
            keys[low++] = t;
        }
    }
    return low;
}

static void solve(int* keys, int nk, int* locks, int nl, int* answer) {
    while (nk > 0) {
        state ^= state << 13;
        state ^= state >> 17;
        state ^= state << 5;
        int at = state % nk;
        int pivot = keys[at];
        keys[at] = keys[nk - 1];
        keys[nk - 1] = pivot;
        int low = 0, high = nl, i = 0, partner = 0;
        while (i < high) {
            int j = locks[i];
            int r = ask(pivot, j);
            if (r > 0) {
                locks[i++] = locks[low];
                locks[low++] = j;
            } else if (r < 0) {
                i++;
            } else {
                partner = j;
                locks[i] = locks[--high];
            }
        }
        answer[pivot - 1] = partner;
        int small = split_keys(keys, nk - 1, partner);
        int big_keys = nk - 1 - small, big_locks = high - low;
        if (small < big_keys) {
            solve(keys, small, locks, low, answer);
            keys += small;
            nk = big_keys;
            locks += low;
            nl = big_locks;
        } else {
            solve(keys + small, big_keys, locks + low, big_locks, answer);
            nk = small;
            nl = low;
        }
    }
}

void match_keys(int n, int m, int* answer) {
    static int keys[20005], locks[40005];
    for (int i = 0; i < n; i++) keys[i] = i + 1;
    for (int j = 0; j < m; j++) locks[j] = j + 1;
    solve(keys, n, locks, m, answer);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) if (scanf("%d", &key_size[i]) != 1) return 0;
    for (int j = 0; j < m; j++) if (scanf("%d", &lock_size[j]) != 1) return 0;
    int bits = 32 - __builtin_clz(n);
    limit_q = 3LL * (n + m) * bits;
    static int answer[20005];
    match_keys(n, m, answer);
    for (int i = 0; i < n; i++) printf("%d%c", answer[i], i + 1 == n ? '\n' : ' ');
    return 0;
}
