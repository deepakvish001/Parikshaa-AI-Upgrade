#include <bits/stdc++.h>
using namespace std;

pair<int, int> surplusBoards(int n, const vector<int>& parent, const vector<int>& w) {
    vector<long long> total(w.begin(), w.end());
    for (int i = n; i > 1; i--) {
        total[parent[i]] += total[i];  // viz: add
    }
    vector<char> inside(n + 1, 0);
    int boards = 0, covered = 0;
    for (int i = 1; i <= n; i++) {
        if (i > 1 && inside[parent[i]]) {
            inside[i] = 1;
        } else if (total[i] >= 0) {
            inside[i] = 1;
            boards++;
        }
        if (inside[i]) covered++;
    }
    return {boards, covered};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> w(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> w[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    auto [boards, covered] = surplusBoards(n, parent, w);
    cout << boards << ' ' << covered << '\n';
    return 0;
}
