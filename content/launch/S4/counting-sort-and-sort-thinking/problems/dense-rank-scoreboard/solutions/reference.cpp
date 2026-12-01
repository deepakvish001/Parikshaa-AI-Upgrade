#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n);
    for (int i = 0; i < n; i++) cin >> s[i];
    // (score, position) pairs, sorted by score, highest first. The position travels with the score.
    vector<pair<int, int>> p(n);
    for (int i = 0; i < n; i++) p[i] = {s[i], i};
    sort(p.begin(), p.end(), [](const pair<int, int>& x, const pair<int, int>& y) {
        return x.first > y.first;
    });
    vector<int> ans(n);
    int rank = 0, prev = -1;  // scores are at least 0, so the first team always starts a new score
    for (auto& [score, i] : p) {
        if (score != prev) {
            rank++;
            prev = score;  // viz: newrank
        }
        ans[i] = rank;  // viz: give
    }
    string out;
    out.reserve(7 * n);
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(ans[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
