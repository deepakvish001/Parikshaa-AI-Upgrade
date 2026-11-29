#include <bits/stdc++.h>
using namespace std;

// Return the number of 1 x 1 tiles on a square plot with side x.
// The answer can be up to 10^18, so it must be long long.
long long square(long long x) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long a, b;
        cin >> a >> b;
        cout << square(a) + square(b) << '\n';
    }
    return 0;
}
