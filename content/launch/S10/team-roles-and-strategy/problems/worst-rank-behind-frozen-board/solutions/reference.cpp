#include <bits/stdc++.h>
using namespace std;

// Return the worst rank possible when at most k pending deals are confirmed.
int worstRank(int s, long long p, int k, const vector<int>& solved, const vector<long long>& pen, const vector<vector<int>>& pending) {
    vector<int> needs;
    for (size_t i = 0; i < solved.size(); i++) {
        int x = std::max(0, s - solved[i]);
        if (x > (int)pending[i].size()) continue;
        vector<int> smallest = pending[i];
        sort(smallest.begin(), smallest.end());
        long long cost = pen[i];
        for (int j = 0; j < x; j++) cost += smallest[j];
        if (solved[i] + x == s && cost >= p) x++;
        if (x <= (int)smallest.size()) needs.push_back(x);  // viz: need
    }
    sort(needs.begin(), needs.end());
    int rank = 1;
    for (int x : needs) {
        if (x > k) break;
        k -= x;
        rank++;  // viz: take
    }
    return rank;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, s, k;
    long long p;
    cin >> m >> s >> p >> k;
    vector<int> solved(m);
    vector<long long> pen(m);
    vector<vector<int>> pending(m);
    for (int i = 0; i < m; i++) {
        int c;
        cin >> solved[i] >> pen[i] >> c;
        pending[i].resize(c);
        for (int& x : pending[i]) cin >> x;
    }
    cout << worstRank(s, p, k, solved, pen, pending) << '\n';
    return 0;
}
