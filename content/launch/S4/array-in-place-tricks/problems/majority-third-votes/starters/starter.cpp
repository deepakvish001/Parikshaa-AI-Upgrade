#include <bits/stdc++.h>
using namespace std;

vector<int> solve(int n, const vector<int>& votes) {
    // TODO: return the ids with more than n / 3 votes, in increasing order (empty if none).
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> votes(n);
    for (int i = 0; i < n; i++) cin >> votes[i];
    vector<int> w = solve(n, votes);
    // TODO: print -1 when w is empty
    for (size_t i = 0; i < w.size(); i++) cout << (i ? " " : "") << w[i];
    cout << '\n';
    return 0;
}
