#include <bits/stdc++.h>
using namespace std;

static int up[17][40005];
static long long total[17][40005], lowest[17][40005], highest[17][40005];
static int depthOf[40005];
static int levels;

static int meet(int a, int b) {
    if (depthOf[a] < depthOf[b]) swap(a, b);
    int d = depthOf[a] - depthOf[b];
    for (int k = 0; k < levels; k++)
        if (d >> k & 1) a = up[k][a];
    if (a == b) return a;
    for (int k = levels - 1; k >= 0; k--)
        if (up[k][a] != up[k][b]) {
            a = up[k][a];
            b = up[k][b];
        }
    return up[0][a];
}

struct Piece {
    long long sum, low, high;
};

static Piece climb(int x, int steps) {
    Piece p{0, 0, 0};
    for (int k = 0; k < levels; k++)
        if (steps >> k & 1) {
            p.low = std::min(p.low, p.sum + lowest[k][x]);
            p.high = std::max(p.high, p.sum + highest[k][x]);
            p.sum += total[k][x];
            x = up[k][x];  // viz: piece
        }
    return p;
}

// change[i] belongs to the line above pole i. Return one number per trip.
vector<long long> startCharge(int n, const vector<int>& parent, const vector<int>& change, const vector<pair<int, int>>& trips) {
    levels = 1;
    while ((1 << levels) <= n) levels++;
    up[0][1] = 1;
    for (int i = 2; i <= n; i++) {
        up[0][i] = parent[i];
        total[0][i] = change[i];
        lowest[0][i] = std::min(0, change[i]);
        highest[0][i] = std::max(0, change[i]);
        depthOf[i] = depthOf[parent[i]] + 1;
    }
    for (int k = 1; k < levels; k++)
        for (int i = 1; i <= n; i++) {
            int mid = up[k - 1][i];
            long long s = total[k - 1][i];
            up[k][i] = up[k - 1][mid];
            total[k][i] = s + total[k - 1][mid];
            lowest[k][i] = std::min(lowest[k - 1][i], s + lowest[k - 1][mid]);
            highest[k][i] = std::max(highest[k - 1][i], s + highest[k - 1][mid]);
        }
    vector<long long> answers;
    for (auto [u, v] : trips) {
        int top = meet(u, v);
        Piece first = climb(u, depthOf[u] - depthOf[top]);
        Piece second = climb(v, depthOf[v] - depthOf[top]);
        long long worst = std::min(first.low, first.sum + second.sum - second.high);
        answers.push_back((int)(unsigned)(-worst));  // viz: join
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), change(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 2; i <= n; i++) cin >> change[i];
    vector<pair<int, int>> trips(q);
    for (auto& [u, v] : trips) cin >> u >> v;
    for (long long need : startCharge(n, parent, change, trips)) cout << need << '\n';
    return 0;
}
