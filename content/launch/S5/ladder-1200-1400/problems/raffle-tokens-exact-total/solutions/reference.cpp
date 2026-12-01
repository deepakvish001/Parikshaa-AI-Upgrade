#include <bits/stdc++.h>
using namespace std;

// Backtracking in increasing order, so the ways come out in dictionary order. A branch is kept
// only if it can still be finished: r numbers taken from v, v + 1, ..., n can make exactly every
// total between the r smallest (v + ... + v + r - 1) and the r largest (n - r + 1 + ... + n).
int N, M;
vector<int> path;
vector<vector<int>> ways;

void pick(int start, int r, long long rem) {
    if (r == 0) {
        ways.push_back(path);  // viz: found
        return;
    }
    for (int v = start; v <= N - r + 1; v++) {
        long long low = (long long)r * v + (long long)r * (r - 1) / 2;
        if (low > rem) break;
        long long high = v + (long long)(r - 1) * N - (long long)(r - 1) * (r - 2) / 2;
        if (high < rem) continue;
        path.push_back(v);  // viz: choose
        pick(v + 1, r - 1, rem - v);
        path.pop_back();
        if ((int)ways.size() == M) return;
    }
}

vector<vector<int>> firstWays(int n, int k, long long s, int m) {
    N = n;
    M = m;
    path.clear();
    ways.clear();
    pick(1, k, s);
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k, m;
        long long s;
        cin >> n >> k >> s >> m;
        vector<vector<int>> res = firstWays(n, k, s, m);
        out += to_string(res.size()) + "\n";
        for (auto& w : res) {
            for (size_t i = 0; i < w.size(); i++) {
                if (i) out += ' ';
                out += to_string(w[i]);
            }
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
