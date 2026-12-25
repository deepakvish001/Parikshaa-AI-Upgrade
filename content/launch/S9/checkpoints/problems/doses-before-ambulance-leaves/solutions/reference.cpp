#include <bits/stdc++.h>
using namespace std;

// Return the latest minute to start mixing so that every dose is ready by minute D, or -1.
long long latestStart(long long D, const vector<int>& mix, const vector<int>& rest) {
    int n = mix.size();
    vector<pair<int, int>> order;
    for (int i = 0; i < n; i++) order.push_back({rest[i], mix[i]});
    sort(order.rbegin(), order.rend());
    long long busy = 0, need = 0;
    for (auto& dose : order) {
        busy += dose.second;  // viz: mixing
        need = std::max(need, busy + dose.first);  // viz: ready
    }
    return D >= need ? D - need : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long D;
    cin >> n >> D;
    vector<int> mix(n), rest(n);
    for (int& x : mix) cin >> x;
    for (int& x : rest) cin >> x;
    cout << latestStart(D, mix, rest) << '\n';
    return 0;
}
