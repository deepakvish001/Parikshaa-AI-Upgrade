#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int small_block(int m, int K, int at, int used, int sum, int* q) {
    if (at == m) return sum == K;
    for (int v = 0; v < m; v++) {
        if (v == at || (used >> v & 1)) continue;
        q[at] = v;
        if (small_block(m, K, at + 1, used | 1 << v, sum + abs(v - at), q)) return 1;
    }
    return 0;
}

/* Writes the new spots into p[0..n-1]. Returns 1, or 0 if it is impossible. */
int new_spots(int n, long long K, int* p) {
    long long low = n + n % 2;
    if (n < 2 || K % 2 || K < low || K > (long long)n * n / 2) return 0;
    int left = 0, m = n;
    while (m > 0) {
        if (K <= 2LL * m - 2) {
            int size = (int)(K - m + 2);
            for (int i = left; i < left + size - 1; i++) p[i] = i + 2;
            p[left + size - 1] = left + 1;
            for (int i = left + size; i < left + m; i += 2) { p[i] = i + 2; p[i + 1] = i + 1; }
            break;
        }
        if (m <= 7) {
            int q[8];
            small_block(m, (int)K, 0, 0, 0, q);
            for (int i = 0; i < m; i++) p[left + i] = left + q[i] + 1;
            break;
        }
        int inside = m - 2 + (m - 2) % 2;
        int right = left + m - 1;
        if (K - 2LL * (m - 1) >= inside) {
            p[left] = right + 1; p[right] = left + 1;
            K -= 2LL * (m - 1);
            left++;
        } else {
            p[right - 1] = right + 1; p[right] = right;
            K -= 2;
        }
        m -= 2;
    }
    return 1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static int p[100005];
    while (t--) {
        int n;
        long long K;
        if (scanf("%d %lld", &n, &K) != 2) return 0;
        if (!new_spots(n, K, p)) { printf("-1\n"); continue; }
        for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", p[i]);
        printf("\n");
    }
    return 0;
}
