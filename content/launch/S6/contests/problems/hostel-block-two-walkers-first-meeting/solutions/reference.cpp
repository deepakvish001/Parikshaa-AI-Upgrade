#include <bits/stdc++.h>
using namespace std;

static int depthOf[50001], up_[16][50001];
static int lca(int x, int y) {
    if (depthOf[x] < depthOf[y]) swap(x, y);
    for (int level = 0, gap = depthOf[x] - depthOf[y]; gap; level++, gap >>= 1)
        if (gap & 1) x = up_[level][x];
    if (x == y) return x;
    for (int level = 15; level >= 0; level--)
        if (up_[level][x] != up_[level][y]) x = up_[level][x], y = up_[level][y];
    return up_[0][x];
}
static int dist(int x, int y) {
    return depthOf[x] + depthOf[y] - 2 * depthOf[lca(x, y)];
}
static int joinPoint(int x, int y, int z) {
    int best = lca(x, y);
    for (int other : {lca(x, z), lca(y, z)})
        if (depthOf[other] > depthOf[best]) best = other;
    return best;
}
// parent[i] for landings 2..n. Night j: Aman a[j] -> b[j] from s[j], Bina c[j] -> d[j] from t[j]. Return q answers.
vector<long long> meetTimes(int n, const vector<int>& parent, int q, const vector<int>& a, const vector<int>& b,
                            const vector<int>& s, const vector<int>& c, const vector<int>& d, const vector<int>& t) {
    up_[0][1] = 1;
    depthOf[1] = 0;
    for (int i = 2; i <= n; i++) {
        up_[0][i] = parent[i];
        depthOf[i] = depthOf[parent[i]] + 1;
    }
    for (int level = 1; level < 16; level++)
        for (int i = 1; i <= n; i++) up_[level][i] = up_[level - 1][up_[level - 1][i]];
    vector<long long> answers;
    for (int j = 0; j < q; j++) {
        int u = a[j], v = b[j];
        int x = joinPoint(u, v, c[j]);
        int y = joinPoint(u, v, d[j]);
        long long meet = -1;
        if (x != y || dist(c[j], x) + dist(x, d[j]) == dist(c[j], d[j])) {  // viz: shared
            int toX = dist(u, x), toY = dist(u, y);
            long long bina = (long long)t[j] + dist(c[j], x);
            if (toX < toY) {
                if (s[j] + (long long)toX == bina) meet = 2 * bina;
            } else {
                long long aman = (long long)s[j] + toY;
                int length = toX - toY;
                if (llabs(aman - bina) <= length) meet = aman + bina + length;
            }
        }
        answers.push_back(meet);  // viz: night
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), a(q), b(q), s(q), c(q), d(q), t(q);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int j = 0; j < q; j++) cin >> a[j] >> b[j] >> s[j] >> c[j] >> d[j] >> t[j];
    for (long long meet : meetTimes(n, parent, q, a, b, s, c, d, t)) cout << meet << '\n';
    return 0;
}
