#include <bits/stdc++.h>
using namespace std;

long long upto(long long d, long long x, long long m, long long s) {
    long long menuDays = d - d / s;
    return (menuDays + m - x) / m;
}

// each query is {l, r, x}
vector<long long> dishDays(long long m, long long s, const vector<array<long long, 3>>& queries) {
    vector<long long> answers;
    for (const auto& q : queries) {
        long long high = upto(q[1], q[2], m, s);  // viz: ask
        long long low = upto(q[0] - 1, q[2], m, s);
        answers.push_back(high - low);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long m, s;
    int t;
    cin >> m >> s >> t;
    vector<array<long long, 3>> queries(t);
    for (auto& q : queries) cin >> q[0] >> q[1] >> q[2];
    for (long long a : dishDays(m, s, queries)) cout << a << '\n';
    return 0;
}
