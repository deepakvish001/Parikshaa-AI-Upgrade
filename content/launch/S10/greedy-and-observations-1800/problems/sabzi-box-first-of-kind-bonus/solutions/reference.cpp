#include <bits/stdc++.h>
using namespace std;

long long bestBox(int k, const vector<long long>& bonus, const vector<int>& kind, const vector<long long>& value) {
    vector<int> top(bonus.size(), -1);
    for (int i = 0; i < (int)kind.size(); i++) {
        int t = kind[i] - 1;
        if (top[t] < 0 || value[i] > value[top[t]]) top[t] = i;  // viz: best
    }
    vector<long long> key = value;
    for (int t = 0; t < (int)bonus.size(); t++) {
        if (top[t] >= 0) key[top[t]] += bonus[t];  // viz: add
    }
    sort(key.rbegin(), key.rend());
    long long score = 0;
    for (int i = 0; i < k; i++) score += key[i];
    return score;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<long long> bonus(m), value(n);
    vector<int> kind(n);
    for (auto& x : bonus) cin >> x;
    for (int i = 0; i < n; i++) cin >> kind[i] >> value[i];
    cout << bestBox(k, bonus, kind, value) << '\n';
    return 0;
}
