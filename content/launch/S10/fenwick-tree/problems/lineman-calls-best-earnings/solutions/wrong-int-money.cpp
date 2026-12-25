#include <bits/stdc++.h>
using namespace std;

// calls: (pole, pay) in order. Return the largest earning.
long long bestEarnings(int n, long long u, long long d, const vector<pair<int, long long>>& calls) {
    const int size = 100000;
    vector<long long> low(size + 1, LLONG_MIN / 4), high(size + 1, LLONG_MIN / 4);
    long long answer = 0;
    for (auto& call : calls) {
        int x = call.first;
        long long a = LLONG_MIN / 4, b = LLONG_MIN / 4;
        for (int j = x; j; j &= j - 1) a = max(a, low[j]);
        for (int j = size + 1 - x; j; j &= j - 1) b = max(b, high[j]);
        long long value = call.second + max({0LL, a - u * x, b + d * x});  // viz: take
        answer = max(answer, value);
        for (int j = x; j <= size; j += j & -j) low[j] = max(low[j], value + u * x);
        for (int j = size + 1 - x; j <= size; j += j & -j) high[j] = max(high[j], value - d * x);
    }
    return (int)answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long u, d;
    cin >> n >> u >> d;
    vector<pair<int, long long>> calls(n);
    for (auto& c : calls) cin >> c.first >> c.second;
    cout << bestEarnings(n, u, d, calls) << '\n';
    return 0;
}
