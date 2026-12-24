#include <bits/stdc++.h>
using namespace std;

// fee[i] and rest[i] belong to tournament i in date order. Return the largest total.
long long bestEarning(int n, const vector<int>& fee, const vector<int>& rest) {
    vector<long long> best(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) {
        int after = (int)std::min<long long>(n, (long long)i + 1 + rest[i]);
        long long play = fee[i] + best[after];
        best[i] = std::max(best[i + 1], play);  // viz: choose
    }
    return best[0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> fee(n), rest(n);
    for (int& x : fee) cin >> x;
    for (int& x : rest) cin >> x;
    cout << bestEarning(n, fee, rest) << '\n';
    return 0;
}
