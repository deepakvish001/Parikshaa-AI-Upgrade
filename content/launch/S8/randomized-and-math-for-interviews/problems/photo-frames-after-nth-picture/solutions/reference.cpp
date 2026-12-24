#include <bits/stdc++.h>
using namespace std;

// draws[0] is r_(k+1). Each query is {t, f}. Return the answers.
vector<int> framePhotos(int n, int k, const vector<int>& draws, const vector<pair<int, int>>& queries) {
    vector<vector<int>> history(k + 1);
    for (int f = 1; f <= k; f++) history[f].push_back(f);
    for (int i = k + 1; i <= n; i++) {
        int p = draws[i - k - 1] % i + 1;  // viz: arrive
        if (p <= k) history[p].push_back(i);  // viz: show
    }
    vector<int> answers;
    for (auto [t, f] : queries) {
        int seen = upper_bound(history[f].begin(), history[f].end(), t) - history[f].begin();
        answers.push_back(seen ? history[f][seen - 1] : 0);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, q;
    cin >> n >> k >> q;
    vector<int> draws(n - k);
    for (int& r : draws) cin >> r;
    vector<pair<int, int>> queries(q);
    for (auto& [t, f] : queries) cin >> t >> f;
    for (int a : framePhotos(n, k, draws, queries)) cout << a << '\n';
    return 0;
}
