#include <bits/stdc++.h>
using namespace std;

// Return how many zeros are at the end of n! (n factorial).
long long trailingZeros(long long n) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << trailingZeros(n) << '\n';
    }
    return 0;
}
