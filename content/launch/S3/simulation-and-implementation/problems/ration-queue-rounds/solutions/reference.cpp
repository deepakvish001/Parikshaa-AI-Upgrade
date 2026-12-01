#include <bits/stdc++.h>
using namespace std;

// Person i finishes on visit ceil(a_i / k). Everyone still in the queue is served once per
// round in their first order, so the finishing order is: by round, then by first position.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    auto visits = [&](long long need) { return (need + k - 1) / k; };
    vector<pair<long long, int>> finish;
    for (int i = 0; i < n; i++) {
        long long v = visits(a[i]);                                            // viz: visits
        finish.push_back({v, i + 1});
    }
    sort(finish.begin(), finish.end());
    string out;
    for (auto &[v, who] : finish) {
        if (!out.empty()) out += ' ';
        out += to_string(who);                                                 // viz: finish
    }
    out += '\n';
    cout << out;
    return 0;
}
