#include <bits/stdc++.h>
using namespace std;

// Return {-1} if no pick lasts t, else the count followed by the sure acts.
vector<int> sureActs(int n, int t, const vector<int>& d) {
    vector<bitset<10001>> before(n + 1);
    before[0][0] = 1;
    for (int i = 0; i < n; i++) {
        before[i + 1] = before[i] | (before[i] << d[i]);  // viz: front
    }
    if (!before[n][t]) return {-1};
    bitset<10001> after;
    after[0] = 1;
    vector<int> sure;
    for (int i = n - 1; i >= 0; i--) {
        bool without = false;  // viz: back
        for (int a = 0; a <= t && !without; a++) without = before[i][a] && after[t - a];
        if (!without) sure.push_back(i + 1);
        after |= after << d[i];
    }
    sure.push_back((int)sure.size());
    reverse(sure.begin(), sure.end());
    return sure;
}

int main() {
    int n, t;
    cin >> n >> t;
    vector<int> d(n);
    for (int& x : d) cin >> x;
    vector<int> answer = sureActs(n, t, d);
    cout << answer[0] << '\n';
    for (size_t i = 1; i < answer.size(); i++) cout << answer[i] << (i + 1 < answer.size() ? ' ' : '\n');
    return 0;
}
