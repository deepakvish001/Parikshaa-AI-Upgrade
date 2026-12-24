#include <bits/stdc++.h>
using namespace std;

// checks holds {l, x}. Return one answer for each check.
vector<int> daysCovered(const vector<int>& used, const vector<pair<int, long long>>& checks) {
    int n = used.size();
    vector<long long> total(n + 1, 0);
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + used[i];
    vector<int> answer;
    for (auto [l, x] : checks) {
        long long limit = total[l - 1] + x;
        int lo = l - 1, hi = n;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (total[mid] <= limit) {
                lo = mid;  // viz: keep
            } else {
                hi = mid - 1;  // viz: cut
            }
        }
        answer.push_back(lo - (l - 1));
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> used(n);
    for (int& u : used) cin >> u;
    vector<pair<int, long long>> checks(q);
    for (auto& c : checks) cin >> c.first >> c.second;
    for (int days : daysCovered(used, checks)) cout << days << '\n';
    return 0;
}
