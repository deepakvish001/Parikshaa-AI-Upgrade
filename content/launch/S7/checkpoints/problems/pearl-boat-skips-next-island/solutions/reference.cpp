#include <bits/stdc++.h>
using namespace std;

// Returns false when the last island cannot be reached.
bool mostPearls(const vector<long long>& pearl, long long& total) {
    int n = pearl.size();
    const long long none = LLONG_MIN;
    vector<long long> best(n, none);
    best[0] = pearl[0];
    for (int i = 1; i < n; i++) {
        long long before = none;
        if (i >= 2) before = best[i - 2];
        if (i >= 3 && best[i - 3] > before) before = best[i - 3];
        if (before != none) best[i] = before + pearl[i];  // viz: land
    }
    total = best[n - 1];
    return total != none;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> pearl(n);
    for (auto& x : pearl) cin >> x;
    long long total;
    if (mostPearls(pearl, total)) cout << total << '\n';
    else cout << "NO\n";
    return 0;
}
