#include <bits/stdc++.h>
using namespace std;

vector<long long> fewestPicks(vector<int> a, const vector<pair<int, int>>& queries) {
    sort(a.rbegin(), a.rend());
    int n = a.size();
    vector<int> pre(n + 1, 0);
    vector<long long> answers;
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
    for (auto [t, r] : queries) {
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] >= r) lo = mid + 1;
            else hi = mid;
        }
        if (lo < t) {
            answers.push_back(-1);  // viz: none
        } else {
            answers.push_back(pre[t - 1] + (long long)(lo - t + 1) * (r - 1) + pre[n] - pre[lo] + 1);  // viz: ask
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<pair<int, int>> queries(q);
    for (auto& [t, r] : queries) cin >> t >> r;
    for (long long v : fewestPicks(a, queries)) cout << v << '\n';
    return 0;
}
