#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int top_of(int* root, int x) {
    while (root[x] != x) {
        root[x] = root[root[x]];
        x = root[x];
    }
    return x;
}

static long long inverse_of(long long value) {
    long long result = 1, mod = 1000000007;
    for (long long e = mod - 2; e > 0; e >>= 1) {
        if (e & 1) result = result * value % mod;
        value = value * value % mod;
    }
    return result;
}

/* route j joins u[j] and v[j]. Writes the score and the number of sets after every route. */
void patrol_report(int n, const int* a, int m, const int* u, const int* v, long long* score_out, long long* ways_out) {
    int* root = (int*)malloc(n * sizeof(int));
    int* low = (int*)malloc(n * sizeof(int));
    int* many = (int*)malloc(n * sizeof(int));
    int* ring = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) {
        root[i] = i;
        low[i] = a[i];
        many[i] = 1;
    }
    long long score = 0, ways = 1;
    for (int j = 0; j < m; j++) {
        int x = top_of(root, u[j] - 1), y = top_of(root, v[j] - 1);
        for (int side = 0; side < (x == y ? 1 : 2); side++) {
            int r = side == 0 ? x : y;
            if (ring[r]) continue;
            score += low[r];
            ways = ways * inverse_of(many[r]) % 1000000007;
        }
        if (x == y) {
            ring[x] = 1;
        } else {
            root[y] = x;
            ring[x] |= ring[y];
            if (low[y] < low[x]) {
                low[x] = low[y];
                many[x] = many[y];
            } else if (low[y] == low[x]) {
                many[x] += many[y];
            }
        }
        if (!ring[x]) {
            score -= low[x];
            ways = ways * many[x] % 1000000007;
        }
        score_out[j] = score;
        ways_out[j] = ways;
    }
    free(root); free(low); free(many); free(ring);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int* u = (int*)malloc(m * sizeof(int));
    int* v = (int*)malloc(m * sizeof(int));
    for (int j = 0; j < m; j++) scanf("%d %d", &u[j], &v[j]);
    long long* score = (long long*)malloc(m * sizeof(long long));
    long long* ways = (long long*)malloc(m * sizeof(long long));
    patrol_report(n, a, m, u, v, score, ways);
    for (int j = 0; j < m; j++) printf("%lld %lld\n", score[j], ways[j]);
    free(a); free(u); free(v); free(score); free(ways);
    return 0;
}
