#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long M1 = 1000000007LL, M2 = 998244353LL;
static long long h1[100005], h2[100005], w1[100005], w2[100005];

static int same(int a, int b, int len) {
    long long x = (h1[a + len] - h1[a] * w1[len] - h1[b + len] + h1[b] * w1[len]) % M1;
    if (x != 0) return 0;
    long long y = (h2[a + len] - h2[a] * w2[len] - h2[b + len] + h2[b] * w2[len]) % M2;
    return y == 0;
}

static int next_bad(const char* s, int i, int end, int p) {
    if (i >= end) return end;
    if (s[i] != s[i + p]) return i;
    int low = 1, high = end - i;
    while (low < high) {
        int mid = (low + high + 1) / 2;
        if (same(i, i + p, mid)) low = mid;
        else high = mid - 1;
    }
    return i + low;
}

/* queries[k] = {l, r, p}; write 1 (yes) or 0 (no) into answers[k]. */
void check_log(const char* s, int n, int q, const int (*queries)[3], int* answers) {
    srand((unsigned)time(NULL));
    long long b1 = 300 + rand() % 900000000, b2 = 300 + rand() % 900000000;
    w1[0] = w2[0] = 1;
    for (int i = 0; i < n; i++) {
        h1[i + 1] = (h1[i] * b1 + s[i]) % M1;
        h2[i + 1] = (h2[i] * b2 + s[i]) % M2;
        w1[i + 1] = w1[i] * b1 % M1;
        w2[i + 1] = w2[i] * b2 % M2;
    }
    for (int k = 0; k < q; k++) {
        int l = queries[k][0], r = queries[k][1], p = queries[k][2];
        int start = l - 1, end = r - p, found = 0, at = start;
        int bad[3];
        while (found < 3) {
            at = next_bad(s, at, end, p);
            if (at >= end) break;
            bad[found++] = at;
            at++;
        }
        int ok = 0;
        if (found == 0) ok = 1;
        else if (found == 1) ok = bad[0] - p < start || bad[0] + 2 * p >= r;
        else if (found == 2) ok = bad[1] == bad[0] + p && s[bad[0]] == s[bad[0] + 2 * p];
        answers[k] = ok;
    }
}

int main(void) {
    static char s[100005];
    static int queries[40005][3], answers[40005];
    int n, q;
    if (scanf("%d %d %100000s", &n, &q, s) != 3) return 0;
    for (int k = 0; k < q; k++) {
        if (scanf("%d %d %d", &queries[k][0], &queries[k][1], &queries[k][2]) != 3) return 0;
    }
    check_log(s, n, q, (const int(*)[3])queries, answers);
    for (int k = 0; k < q; k++) puts(answers[k] ? "YES" : "NO");
    return 0;
}
