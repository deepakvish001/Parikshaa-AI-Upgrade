#include <bits/stdc++.h>
using namespace std;

struct Layers {
    vector<vector<int>> parent, members;
    vector<vector<long long>> shift;
    Layers(int levels, int n) : parent(levels, vector<int>(n + 1)), members(levels, vector<int>(n + 1, 1)),
                                shift(levels, vector<long long>(n + 1, 0)) {
        for (auto& row : parent) iota(row.begin(), row.end(), 0);
    }
    int find(int k, int x, long long& total) {
        total = 0;
        while (parent[k][x] != x) {
            total += shift[k][x];
            x = parent[k][x];
        }
        return x;
    }
    // block b of length 2^k is d heavier than block a, place by place
    bool merge(int k, int a, int b, long long d) {
        long long pa, pb;
        int u = find(k, a, pa), v = find(k, b, pb);
        if (u == v) return pb - pa == d;
        long long w = pa + d - pb;
        if (members[k][u] < members[k][v]) {
            swap(u, v);
            w = -w;
        }
        parent[k][v] = u;
        shift[k][v] = w;
        members[k][u] += members[k][v];
        if (k == 0) return true;
        int half = 1 << (k - 1);
        return merge(k - 1, a, b, d) && merge(k - 1, a + half, b + half, d);
    }
};
// lines holds {kind, a, b, len, d}; len and d are 0 for a question. Return the output lines joined by '\n'.
string blockReports(int n, const vector<array<int, 5>>& lines) {
    Layers g(__lg(n) + 1, n);
    string out;
    int bad = 0;
    for (int line = 1; line <= (int)lines.size(); line++) {
        int kind = lines[line - 1][0], a = lines[line - 1][1], b = lines[line - 1][2];
        int len = lines[line - 1][3], d = lines[line - 1][4];
        if (kind == 1) {
            int k = __lg(len), rest = len - (1 << k);
            bool fine = k >= 0 && rest >= 0;
            for (int i = 0; i < len && fine; i++) fine = g.merge(0, a + i, b + i, d);
            if (!fine) {
                bad = line;
                break;
            }
        } else {
            long long pa, pb;
            int u = g.find(0, a, pa), v = g.find(0, b, pb);
            out += u == v ? to_string(pb - pa) : "?";  // viz: ask
            out += '\n';
        }
    }
    out += to_string(bad);
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 5>> lines(q);
    for (auto& line : lines) {
        line = {0, 0, 0, 0, 0};
        cin >> line[0] >> line[1] >> line[2];
        if (line[0] == 1) cin >> line[3] >> line[4];
    }
    cout << blockReports(n, lines) << '\n';
    return 0;
}
