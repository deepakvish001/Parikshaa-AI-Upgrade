#include <bits/stdc++.h>
using namespace std;

// a[0] is switch 1. jobs holds (l, x). Return one answer per job.
vector<int> lampsNeeded(const vector<int>& a, const vector<pair<int, int>>& jobs) {
    int n = a.size();
    vector<vector<int>> atL(n + 1);
    for (int k = 0; k < (int)jobs.size(); k++) atL[jobs[k].first].push_back(k);
    int val[30] = {0}, pos[30] = {0};
    vector<int> answer(jobs.size());
    for (int l = n; l >= 1; l--) {
        int v = a[l - 1], p = l;
        for (int b = 29; b >= 0 && v; b--) {
            if (!((v >> b) & 1)) continue;
            if (!val[b]) { val[b] = v; pos[b] = p; break; }
            if (p < pos[b]) { swap(val[b], v); swap(pos[b], p); }
            v ^= val[b];
        }
        for (int k : atL[l]) {
            int x = jobs[k].second, last = l - 1;
            for (int b = 29; b >= 0; b--) {
                if (!((x >> b) & 1) || !val[b]) continue;
                x ^= val[b];  // viz: use
                last = max(last, pos[b]);
            }
            answer[k] = x ? -1 : last - l + 1;
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    vector<pair<int, int>> jobs(q);
    for (auto& j : jobs) cin >> j.first >> j.second;
    for (int value : lampsNeeded(a, jobs)) cout << value << '\n';
    return 0;
}
