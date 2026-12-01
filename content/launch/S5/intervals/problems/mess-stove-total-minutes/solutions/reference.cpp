#include <bits/stdc++.h>
using namespace std;

// jobs: (l, r) pairs; the stove burns during [l, r), so a job ending at 20 and one starting at 20 join.
pair<long long, int> stoveReport(vector<pair<long long, long long>>& jobs) {
    sort(jobs.begin(), jobs.end());
    long long start = jobs[0].first, end = jobs[0].second;
    long long total = 0;
    int burns = 1;
    for (size_t i = 1; i < jobs.size(); i++) {
        long long l = jobs[i].first, r = jobs[i].second;
        if (l <= end) {
            // Touches or overlaps the current burn: the flame never goes off. Keep the larger end.
            end = std::max(end, r);  // viz: extend
        } else {
            // A real gap: the current burn is over. Count its minutes and light the stove again.
            total += end - start;
            start = l;
            end = r;
            burns += 1;  // viz: new
        }
    }
    total += end - start;
    return {total, burns};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<pair<long long, long long>> jobs(n);
        for (auto& j : jobs) cin >> j.first >> j.second;
        pair<long long, int> res = stoveReport(jobs);
        out += to_string(res.first) + " " + to_string(res.second) + "\n";
    }
    cout << out;
    return 0;
}
