#include <bits/stdc++.h>
using namespace std;

// Wrong: joins two jobs only when l < end, so a job that starts exactly when the burn ends
// is counted as a new lighting of the stove (the total minutes stay right, the burns do not).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<pair<long long, long long>> jobs(n);
        for (auto& j : jobs) cin >> j.first >> j.second;
        sort(jobs.begin(), jobs.end());
        long long start = jobs[0].first, end = jobs[0].second, total = 0;
        int burns = 1;
        for (int i = 1; i < n; i++) {
            if (jobs[i].first < end) {
                end = std::max(end, jobs[i].second);
            } else {
                total += end - start;
                start = jobs[i].first;
                end = jobs[i].second;
                burns++;
            }
        }
        total += end - start;
        cout << total << " " << burns << "\n";
    }
    return 0;
}
