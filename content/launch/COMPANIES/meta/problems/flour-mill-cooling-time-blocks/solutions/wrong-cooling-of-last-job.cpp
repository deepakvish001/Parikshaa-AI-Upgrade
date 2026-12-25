#include <bits/stdc++.h>
using namespace std;

// jobs holds {s, e}. Return {runs, busy minutes}.
pair<int, long long> millBlocks(int n, long long q, vector<pair<long long, long long>> jobs) {
    sort(jobs.begin(), jobs.end());
    long long start = jobs[0].first, finish = jobs[0].second, total = 0;
    int runs = 1;
    long long rest = 0;
    for (auto& [s, e] : jobs) {
        if (s <= finish + rest) {
            finish = std::max(finish, e);
            rest = (e - s) / q;
        } else {
            total += finish - start + (finish - start) / q;
            runs++;
            start = s; finish = e;
            rest = (e - s) / q;
        }
    }
    total += finish - start + (finish - start) / q;
    return {runs, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long q;
    cin >> n >> q;
    vector<pair<long long, long long>> jobs(n);
    for (auto& job : jobs) cin >> job.first >> job.second;
    auto [runs, total] = millBlocks(n, q, jobs);
    cout << runs << ' ' << total << '\n';
    return 0;
}
