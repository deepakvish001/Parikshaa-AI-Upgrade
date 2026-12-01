#include <bits/stdc++.h>
using namespace std;

// Return how many ways to place the weights (right pan, dal pan or box) so that x grams of dal balance.
// The count can pass 2^31: it is long long.
long long countWays(const vector<long long>& w, long long x) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    int n;
    long long x;
    cin >> n >> x;
    vector<long long> w(n);
    for (auto& v : w) cin >> v;
    cout << countWays(w, x) << '\n';
    return 0;
}
