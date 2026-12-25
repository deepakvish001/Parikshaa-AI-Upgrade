#include <bits/stdc++.h>
using namespace std;

// Return, for each target rank, the fewest further lots needed, or -1.
vector<int> lotsNeeded(int s, long long p, long long t, long long e, vector<int> d, const vector<int>& solved, const vector<long long>& pen, const vector<int>& targets) {
    vector<pair<int, long long>> table;
    for (size_t j = 0; j < solved.size(); j++) table.push_back({-solved[j], pen[j]});
    sort(table.begin(), table.end());
    sort(d.begin(), d.end());
    vector<int> ranks;
    long long clock = t, penalty = p;
    int have = s;
    size_t k = 0;
    while (true) {
        ranks.push_back(1 + (lower_bound(table.begin(), table.end(), make_pair(-have, penalty)) - table.begin()));  // viz: rank
        if (k == d.size() || clock + d[k] > e) break;
        clock += d[k];
        penalty += clock;
        have++;
        k++;
    }
    vector<int> answer;
    for (int r : targets) {
        int lo = 0, hi = ranks.size();
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (ranks[mid] <= r) hi = mid;
            else lo = mid + 1;
        }
        answer.push_back(lo < (int)ranks.size() ? lo : -1);  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q, s;
    long long p, t, e;
    cin >> n >> m >> q >> s >> p >> t >> e;
    vector<int> d(n), solved(m), targets(q);
    vector<long long> pen(m);
    for (int& x : d) cin >> x;
    for (int j = 0; j < m; j++) cin >> solved[j] >> pen[j];
    for (int& x : targets) cin >> x;
    for (int x : lotsNeeded(s, p, t, e, d, solved, pen, targets)) cout << x << ' ';
    cout << '\n';
    return 0;
}
