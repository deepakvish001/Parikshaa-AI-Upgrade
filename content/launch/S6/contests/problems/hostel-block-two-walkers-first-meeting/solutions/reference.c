#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int depth_of[50001], up_[16][50001];
static int lca(int x, int y) {
    if (depth_of[x] < depth_of[y]) {
        int swap = x;
        x = y;
        y = swap;
    }
    for (int level = 0, gap = depth_of[x] - depth_of[y]; gap; level++, gap >>= 1)
        if (gap & 1) x = up_[level][x];
    if (x == y) return x;
    for (int level = 15; level >= 0; level--)
        if (up_[level][x] != up_[level][y]) {
            x = up_[level][x];
            y = up_[level][y];
        }
    return up_[0][x];
}
static int dist(int x, int y) {
    return depth_of[x] + depth_of[y] - 2 * depth_of[lca(x, y)];
}
static int join_point(int x, int y, int z) {
    int best = lca(x, y), one = lca(x, z), two = lca(y, z);
    if (depth_of[one] > depth_of[best]) best = one;
    if (depth_of[two] > depth_of[best]) best = two;
    return best;
}
/* parent[i] for landings 2..n. Night j: Aman a[j] -> b[j] from s[j], Bina c[j] -> d[j] from t[j]. */
void meet_times(int n, const int* parent, int q, const int* a, const int* b, const int* s, const int* c,
                const int* d, const int* t, long long* answers) {
    up_[0][1] = 1;
    depth_of[1] = 0;
    for (int i = 2; i <= n; i++) {
        up_[0][i] = parent[i];
        depth_of[i] = depth_of[parent[i]] + 1;
    }
    for (int level = 1; level < 16; level++)
        for (int i = 1; i <= n; i++) up_[level][i] = up_[level - 1][up_[level - 1][i]];
    for (int j = 0; j < q; j++) {
        int u = a[j], v = b[j];
        int x = join_point(u, v, c[j]);
        int y = join_point(u, v, d[j]);
        long long meet = -1;
        if (x != y || dist(c[j], x) + dist(x, d[j]) == dist(c[j], d[j])) {
            int to_x = dist(u, x), to_y = dist(u, y);
            long long bina = (long long)t[j] + dist(c[j], x);
            if (to_x < to_y) {
                if (s[j] + (long long)to_x == bina) meet = 2 * bina;
            } else {
                long long aman = (long long)s[j] + to_y;
                int length = to_x - to_y;
                if (llabs(aman - bina) <= length) meet = aman + bina + length;
            }
        }
        answers[j] = meet;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    int* night[6];
    for (int k = 0; k < 6; k++) night[k] = (int*)calloc(q, sizeof(int));
    for (int j = 0; j < q; j++)
        for (int k = 0; k < 6; k++) scanf("%d", &night[k][j]);
    long long* answers = (long long*)calloc(q, sizeof(long long));
    meet_times(n, parent, q, night[0], night[1], night[2], night[3], night[4], night[5], answers);
    for (int j = 0; j < q; j++) printf("%lld\n", answers[j]);
    return 0;
}
