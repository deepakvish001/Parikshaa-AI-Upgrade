#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long u64;
#define MOD ((1ULL << 61) - 1)

static u64 mulm(u64 a, u64 b) {
    __uint128_t p = (__uint128_t)a * b;
    u64 r = (u64)(p >> 61) + (u64)(p & MOD);
    return r >= MOD ? r - MOD : r;
}

static const char *S, *T;
static int N, M;
static u64 *PW, *HS, *HT;

static u64* hashes(const char* s, int n) {
    u64* h = calloc(n + 1, sizeof(u64));
    for (int i = 0; i < n; i++) h[i + 1] = (mulm(h[i], 131542391) + s[i]) % MOD;
    return h;
}

static int slide(int x, int y) {
    int lo = 0, hi = N - x < M - y ? N - x : M - y;
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        u64 a = (HS[x + mid] + MOD - mulm(HS[x], PW[mid])) % MOD;
        u64 b = (HT[y + mid] + MOD - mulm(HT[y], PW[mid])) % MOD;
        if (a == b) lo = mid;
        else hi = mid - 1;
    }
    return x + lo;
}
int fewest_marks(const char* s, const char* t, int k) {
    S = s;
    T = t;
    N = strlen(s);
    M = strlen(t);
    int goal = N - M, top = N > M ? N : M;
    if (goal > k || -goal > k) return -1;
    PW = malloc((top + 1) * sizeof(u64));
    PW[0] = 1;
    for (int i = 1; i <= top; i++) PW[i] = mulm(PW[i - 1], 131542391);
    HS = hashes(s, N);
    HT = hashes(t, M);
    const int none = -1000000000, mid = k + 2;
    static int last[1010], now[1010];
    for (int i = 0; i < 1010; i++) last[i] = now[i] = none;
    last[mid] = slide(0, 0);
    if (goal == 0 && last[mid] == N) return 0;
    for (int e = 1; e <= k; e++) {
        for (int d = -e; d <= e; d++) {
            if (d < -M || d > N) continue;
            int here = last[mid + d];
            int x = here + 1;
            if (last[mid + d - 1] + 1 > x) x = last[mid + d - 1] + 1;
            if (last[mid + d + 1] > x) x = last[mid + d + 1];
            if (here >= 0) {
                int y = here - d;
                if (here + 1 < N && y + 1 < M && S[here] == T[y + 1] && S[here + 1] == T[y] && here + 2 > x) x = here + 2;
            }
            if (x > N) x = N;
            if (x > M + d) x = M + d;
            if (x < 0 || x < d) continue;
            now[mid + d] = slide(x, x - d);
        }
        memcpy(last, now, sizeof(now));
        if (last[mid + goal] == N) return e;
    }
    return -1;
}

int main(void) {
    int k;
    static char s[400005], t[400005];
    if (scanf("%d %400000s %400000s", &k, s, t) != 3) return 0;
    printf("%d\n", fewest_marks(s, t, k));
    return 0;
}
