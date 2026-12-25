#include <bits/stdc++.h>
using namespace std;

long long leastGrumbling(const vector<int>& t, const vector<int>& w) {
    vector<pair<int, int>> jobs;
    long long after = 0;
    for (size_t i = 0; i < t.size(); i++) {
        jobs.push_back({t[i], w[i]});
        after += w[i];
    }
    sort(jobs.begin(), jobs.end(), [](const pair<int, int>& a, const pair<int, int>& b) {
        return a.first * b.second < b.first * a.second;
    });
    int clock = 0, total = 0;
    long long best = 0;
    for (auto [minutes, weight] : jobs) {
        clock += minutes;
        after -= weight;
        total += weight * clock;
        best = max(best, weight * clock + minutes * after);  // viz: phone
    }
    return total - best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n), w(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> w[i];
    cout << leastGrumbling(t, w) << '\n';
    return 0;
}
