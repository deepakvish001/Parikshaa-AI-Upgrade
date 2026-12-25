#include <bits/stdc++.h>
using namespace std;

long long fewestRounds(long long k, const vector<long long>& a) {
    long long most = 0, full = 0;
    int total = 0;
    for (long long x : a) {
        total += x;
        if (x > most) {
            most = x, full = 1;  // viz: top
        } else if (x == most) {
            full++;  // viz: same
        }
    }
    long long rounds = max(2 * most - 1, (total + k - 1) / k);
    if (rounds == 2 * most - 1 && full > k) rounds++;
    return rounds;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << fewestRounds(k, a) << '\n';
    return 0;
}
