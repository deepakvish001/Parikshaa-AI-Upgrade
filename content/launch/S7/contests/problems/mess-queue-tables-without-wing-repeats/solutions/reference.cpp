#include <bits/stdc++.h>
using namespace std;

// w[i] is the wing of the student at place i. Return the number of plans modulo 1000000007.
long long seatingPlans(const vector<int>& w) {
    const long long mod = 1000000007;
    int n = w.size();
    vector<long long> before(n + 2, 0);  // before[k] = plans[0] + ... + plans[k - 1]
    before[1] = 1;
    unordered_map<int, int> seen;
    seen.reserve(2 * n);
    int left = 0;
    long long plans = 1;
    for (int i = 1; i <= n; i++) {
        int wing = w[i - 1];
        left = max(left, seen[wing]);
        seen[wing] = i;
        plans = i - 2 >= left ? (before[i - 1] - before[left] + mod) % mod : 0;  // viz: seat
        before[i + 1] = (before[i] + plans) % mod;
    }
    return plans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << seatingPlans(w) << '\n';
    return 0;
}
