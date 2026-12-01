#include <bits/stdc++.h>
using namespace std;

// SLOW: for every job, scans all m machines to find the smallest free number or the earliest free one.
// Correct, but O(n * m): about 3.5 * 10^9 steps for 7 * 10^4 jobs and 5 * 10^4 machines.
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
        vector<long long> freeAt(m + 1, 0);
        vector<int> done(m + 1, 0);
        long long wait = 0, last = 0;
        for (auto& jb : jobs) {
            long long s = jb.first, d = dur[jb.second];
            int firstFree = -1, earliest = 1;
            for (int id = 1; id <= m; id++) {
                if (freeAt[id] <= s && firstFree == -1) firstFree = id;
                if (freeAt[id] < freeAt[earliest]) earliest = id;
            }
            int pick = firstFree != -1 ? firstFree : earliest;
            long long start = max(s, freeAt[pick]);
            wait += start - s;
            freeAt[pick] = start + d;
            done[pick]++;
            last = max(last, start + d);
        }
        int best = 1;
        for (int id = 2; id <= m; id++)
            if (done[id] > done[best]) best = id;
        cout << wait << ' ' << last << ' ' << best << '\n';
    }
    return 0;
}
