#include <bits/stdc++.h>
using namespace std;

// have has m numbers, rate has m - 1. Return {trades, cards left}.
pair<long long, long long> tradeStars(int m, const vector<long long>& have, const vector<long long>& rate) {
    long long left = 0, carry = 0;
int trades = 0;
    for (int i = 0; i < m - 1; i++) {
        long long c = have[i] + carry;
        carry = c / rate[i];  // viz: level
        trades += carry;
        left += c % rate[i];
    }
    left += have[m - 1] + carry;
    return {trades, left};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<long long> have(m), rate(m - 1);
    for (auto& v : have) cin >> v;
    for (auto& v : rate) cin >> v;
    auto [trades, left] = tradeStars(m, have, rate);
    cout << trades << ' ' << left << '\n';
    return 0;
}
