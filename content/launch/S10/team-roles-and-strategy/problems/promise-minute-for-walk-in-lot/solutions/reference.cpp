#include <bits/stdc++.h>
using namespace std;

// d[i], c[i]: minutes and cut-off of old lot i+1. Return the smallest promise for each x, or -1.
vector<long long> promiseTimes(const vector<int>& d, const vector<int>& c, const vector<int>& xs) {
    int n = d.size();
    vector<pair<int, int>> lots;
    for (int i = 0; i < n; i++) lots.push_back({c[i], d[i]});
    sort(lots.begin(), lots.end());
    vector<long long> done(n + 1, 0), low(n + 1, 1000000000000000000LL);
    for (int i = 0; i < n; i++) done[i + 1] = done[i] + lots[i].second;
    for (int i = n - 1; i >= 0; i--) low[i] = std::min(low[i + 1], lots[i].first - done[i + 1]);  // viz: spare
    vector<long long> answer;
    for (int x : xs) {
        if (low[0] < 0) { answer.push_back(-1); continue; }
        int k = lower_bound(low.begin(), low.end(), (long long)x) - low.begin();
        answer.push_back(done[k] + x);  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> d(n), c(n), xs(q);
    for (int& v : d) cin >> v;
    for (int& v : c) cin >> v;
    for (int& v : xs) cin >> v;
    for (long long t : promiseTimes(d, c, xs)) cout << t << ' ';
    cout << '\n';
    return 0;
}
