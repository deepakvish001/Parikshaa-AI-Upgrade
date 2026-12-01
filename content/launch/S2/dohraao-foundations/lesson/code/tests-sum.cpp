#include <bits/stdc++.h>
using namespace std;

void solve() {
    int n;
    cin >> n;
    long long sum = 0;               // fresh for every test case
    int evens = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        sum += x;
        if (x % 2 == 0) evens++;     // % 2 == 0 is safe for negatives too
    }
    cout << sum << ' ' << evens << '\n';
}

int main() {
    int t;
    cin >> t;
    while (t--) solve();
    return 0;
}
