#include <bits/stdc++.h>
using namespace std;

// arcs[i] = {l, r}, going forward from l to r. Return the smallest c.
int fewestPerHook(long long n, const vector<pair<long long, long long>>& arcs) {
    vector<pair<long long, long long>> jobs;
    for (auto& a : arcs) {
        long long l = a.first, end = a.second >= l ? a.second : a.second + n;
        jobs.push_back({l, end});
        jobs.push_back({l + n, end + n});
    }
    sort(jobs.begin(), jobs.end());
    auto enough = [&](int c) {
        priority_queue<long long, vector<long long>, greater<long long>> waiting;
        size_t i = 0;
        long long hook = 0;
        while (i < jobs.size() || !waiting.empty()) {
            if (waiting.empty()) hook = jobs[i].first;
            while (i < jobs.size() && jobs[i].first <= hook) waiting.push(jobs[i++].second);
            for (int s = 0; s < c && !waiting.empty(); s++) {
                if (waiting.top() < hook) return false;
                waiting.pop();
            }
            hook++;  // viz: hook
        }
        return true;
    };
    int low = (arcs.size() + n - 1) / n, high = arcs.size();
    while (low < high) {
        int mid = (low + high) / 2;
        if (enough(mid)) high = mid;  // viz: try
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    int k;
    cin >> n >> k;
    vector<pair<long long, long long>> arcs(k);
    for (auto& a : arcs) cin >> a.first >> a.second;
    cout << fewestPerHook(n, arcs) << '\n';
    return 0;
}
