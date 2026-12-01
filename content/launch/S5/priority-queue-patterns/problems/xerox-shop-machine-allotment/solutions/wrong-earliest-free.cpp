#include <bits/stdc++.h>
using namespace std;

// WRONG: one heap of (free minute, machine). When several machines are already free, it takes the one
// that became free EARLIEST, not the one with the smallest number.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, m;
        cin >> n >> m;
        vector<pair<long long, int>> jobs(n);
        vector<long long> dur(n);
        for (int j = 0; j < n; j++) {
            cin >> jobs[j].first >> dur[j];
            jobs[j].second = j;
        }
        sort(jobs.begin(), jobs.end());
        priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> pq;
        for (int id = 1; id <= m; id++) pq.push({0, id});
        vector<int> done(m + 1, 0);
        long long wait = 0, last = 0;
        for (auto& jb : jobs) {
            long long s = jb.first, d = dur[jb.second];
            auto top = pq.top();
            pq.pop();
            long long start = max(s, top.first);
            wait += start - s;
            pq.push({start + d, top.second});
            done[top.second]++;
            last = max(last, start + d);
        }
        int best = 1;
        for (int id = 2; id <= m; id++)
            if (done[id] > done[best]) best = id;
        cout << wait << ' ' << last << ' ' << best << '\n';
    }
    return 0;
}
