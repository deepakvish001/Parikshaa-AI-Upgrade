#include <bits/stdc++.h>
using namespace std;

// Bug: after choosing v it continues from v instead of v + 1, so a token can be taken twice. For
// n = 6, k = 3, S = 10 it also prints ways like 2 2 6, 2 4 4 and 3 3 4.
int N, M, found;
vector<int> path;
vector<vector<int>> ways;

void pick(int start, int r, long long rem) {
    if (r == 0) {
        if (rem == 0) {
            ways.push_back(path);
            found++;
        }
        return;
    }
    for (int v = start; v <= N; v++) {
        if ((long long)v * r > rem) break;
        path.push_back(v);
        pick(v, r - 1, rem - v);
        path.pop_back();
        if (found == M) return;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int k;
        long long s;
        cin >> N >> k >> s >> M;
        found = 0;
        path.clear();
        ways.clear();
        pick(1, k, s);
        cout << ways.size() << "\n";
        for (auto& w : ways) {
            for (size_t i = 0; i < w.size(); i++) cout << (i ? " " : "") << w[i];
            cout << "\n";
        }
    }
    return 0;
}
