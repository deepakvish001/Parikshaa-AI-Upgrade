#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent[30005], sign_[30005], path_[30005];
static long long offset_[30005];

static int find_root(int v) {
    int size = 0;
    while (parent[v] != v) {
        path_[size++] = v;
        v = parent[v];
    }
    for (int i = size - 1; i >= 0; i--) {
        int u = path_[i], p = parent[u];
        if (p == v) continue;
        offset_[u] += sign_[u] * offset_[p];
        sign_[u] *= sign_[p];
        parent[u] = v;
    }
    return v;
}

/* kind[i] is '+' or '?', s[i] is 0 for a question. Writes the answers and returns how many. */
int pair_weights(int n, int q, const char* kind, const int* a, const int* b, const long long* s, long long* answers) {
    static long long value[30005];
    static char known[30005];
    for (int v = 0; v <= n; v++) {
        parent[v] = v;
        sign_[v] = 1;
    }
    int total = 0;
    for (int i = 0; i < q; i++) {
        int ra = find_root(a[i]), rb = find_root(b[i]);
        int sa = sign_[a[i]], sb = sign_[b[i]];
        long long da = offset_[a[i]], db = offset_[b[i]];
        if (kind[i] == '?') {
            if (ra == rb && sa != sb) answers[total++] = da + db;
            else if (known[ra] && known[rb]) answers[total++] = sa * value[ra] + da + sb * value[rb] + db;
            else answers[total++] = -1;
        } else if (ra != rb) {
            parent[rb] = ra;
            sign_[rb] = -sa * sb;
            offset_[rb] = sb * (s[i] - da - db);
            if (!known[ra] && known[rb]) {
                known[ra] = 1;
                value[ra] = (value[rb] - offset_[rb]) * sign_[rb];
            }
        } else if (sa == sb) {
            known[ra] = 1;
            value[ra] = sa * (s[i] - da - db) / 2;
        }
    }
    return total;
}

int main(void) {
    static char kind[30005];
    static int a[30005], b[30005];
    static long long s[30005], answers[30005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < q; i++) {
        scanf(" %c %d %d", &kind[i], &a[i], &b[i]);
        if (kind[i] == '+') scanf("%lld", &s[i]);
    }
    int total = pair_weights(n, q, kind, a, b, s, answers);
    for (int i = 0; i < total; i++) printf("%lld\n", answers[i]);
    return 0;
}
