#include <bits/stdc++.h>
using namespace std;

// pos[i], dir[i] describe porter i + 1. Return {porter, second} for each k in ks.
vector<pair<int, long long>> leaveOrder(int L, const vector<int>& pos, const string& dir, const vector<int>& ks) {
    int n = pos.size();
    vector<long long> times;
    for (int i = 0; i < n; i++) {
        times.push_back(dir[i] == 'E' ? (long long)L - pos[i] : (long long)L + pos[i]);  // viz: ghost
    }
    sort(times.begin(), times.end());
    vector<pair<int, int>> order;
    for (int i = 0; i < n; i++) order.push_back({pos[i], i + 1});
    sort(order.rbegin(), order.rend());
    vector<pair<int, long long>> answer;
    for (int k : ks) {
        answer.push_back({order[k - 1].second, times[k - 1]});  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L, q;
    cin >> n >> L >> q;
    vector<int> pos(n), ks(q);
    for (int& x : pos) cin >> x;
    string dir;
    cin >> dir;
    for (int& k : ks) cin >> k;
    for (auto& [porter, second] : leaveOrder(L, pos, dir, ks)) cout << porter << ' ' << second << '\n';
    return 0;
}
