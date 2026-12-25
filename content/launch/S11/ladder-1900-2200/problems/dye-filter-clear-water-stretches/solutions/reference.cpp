#include <bits/stdc++.h>
using namespace std;

// m[c] is the filter size of dye c (m[0] unused). Return the number of clear stretches.
long long clearStretches(const vector<int>& m, const vector<int>& drops) {
    mt19937_64 pick(chrono::steady_clock::now().time_since_epoch().count());
    vector<unsigned long long> weight(m.size()), states{0};
    for (auto& w : weight) w = pick();
    vector<int> count(m.size(), 0);
    unsigned long long state = 0;
    for (int c : drops) {
        state += weight[c];
        if (++count[c] == m[c]) {
            count[c] = 0;
            state -= weight[c] * (unsigned long long)m[c];
        }
        states.push_back(state);  // viz: drop
    }
    sort(states.begin(), states.end());
    long long total = 0, same = 0;
    for (size_t i = 1; i < states.size(); i++) {
        same = states[i] == states[i - 1] ? same + 1 : 0;
        total += same;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> m(k + 1, 0), drops(n);
    for (int i = 1; i <= k; i++) cin >> m[i];
    for (int& c : drops) cin >> c;
    cout << clearStretches(m, drops) << '\n';
    return 0;
}
