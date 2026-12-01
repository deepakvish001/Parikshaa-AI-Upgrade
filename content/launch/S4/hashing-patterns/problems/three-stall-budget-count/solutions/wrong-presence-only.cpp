#include <bits/stdc++.h>
using namespace std;

// Bug: remembers only whether a price appeared on the left (a set), not how many stalls had it,
// so 2 left stalls with the same price count as 1 way instead of 2.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long T;
    cin >> n >> T;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    unordered_set<long long> before;
    long long ways = 0;
    for (int j = 0; j < n; j++) {
        for (int k = j + 1; k < n; k++)
            if (before.count(T - a[j] - a[k])) ways++;
        before.insert(a[j]);
    }
    cout << ways << '\n';
    return 0;
}
