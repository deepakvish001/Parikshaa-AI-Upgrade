#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every pair of cards i < j and keeps the matching pairs of numbers in
// a set. That is n(n - 1) / 2 checks, about 2 * 10^10 for 2 * 10^5 cards.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    set<pair<long long, long long>> jodis;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (a[i] + a[j] == t) jodis.insert({min(a[i], a[j]), max(a[i], a[j])});
    cout << jodis.size() << '\n';
    return 0;
}
