#include <stdio.h>
#include <stdlib.h>
#include <time.h>

#define TOP 1000000
#define P1 1000000007LL
#define P2 998244353LL
static long long one[TOP + 1], two[TOP + 1];

int count_shifted(int m, const int* pattern, int n, const int* row) {
    if (n < m) return 0;
    srand((unsigned)time(NULL) ^ (unsigned)clock());
    long long b1 = 2 + (((long long)rand() << 16) ^ rand()) % (P1 - 3);
    long long b2 = 2 + (((long long)rand() << 16) ^ rand()) % (P2 - 3);
    one[0] = two[0] = 1;
    for (int i = 1; i <= TOP; i++) {
        one[i] = one[i - 1] * b1 % P1;
        two[i] = two[i - 1] * b2 % P2;
    }
    long long want = 0, ha = 0, hb = 0, s = 0, wa = 0, wb = 0;
    for (int i = 0; i < m; i++) {
        want += pattern[i];
        ha = (ha + one[pattern[i]]) % P1;
        hb = (hb + two[pattern[i]]) % P2;
        s += row[i];
        wa = (wa + one[row[i]]) % P1;
        wb = (wb + two[row[i]]) % P2;
    }
    int total = 0;
    for (int start = 0; start + m <= n; start++) {
        if (start) {
            int in = row[start + m - 1], out = row[start - 1];
            s += in - out;
            wa = (wa + one[in] - one[out] + P1) % P1;
            wb = (wb + two[in] - two[out] + P2) % P2;
        }
        long long diff = s - want;
        long long d = diff / m;
        long long up = d > 0 ? d : 0, down = d < 0 ? -d : 0;
        total += diff % m == 0 && wa * one[down] % P1 == ha * one[up] % P1 && wb * two[down] % P2 == hb * two[up] % P2;
    }
    return total;
}

int main(void) {
    int m, n;
    if (scanf("%d %d", &m, &n) != 2) return 0;
    int* pattern = (int*)malloc(m * sizeof(int));
    int* row = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &pattern[i]);
    for (int i = 0; i < n; i++) scanf("%d", &row[i]);
    printf("%d\n", count_shifted(m, pattern, n, row));
    return 0;
}
