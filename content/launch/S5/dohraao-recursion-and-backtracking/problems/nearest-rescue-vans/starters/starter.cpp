#include <bits/stdc++.h>
using namespace std;

// Return {the number of the k-th nearest van, the total distance of the k nearest vans}.
// Nearer comes first; on equal distance the smaller van number comes first.
// Distances reach 2 * 10^9 and the total reaches 2 * 10^14: use long long.
pair<int, long long> callVans(const vector<long long>& p, long long x, int k) {
    // TODO: your code here
    return {0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    int n, k;
    long long x;
    cin >> n >> k >> x;
    vector<long long> p(n);
    for (auto& v : p) cin >> v;
    auto [van, total] = callVans(p, x, k);
    cout << van << ' ' << total << '\n';
    return 0;
}
