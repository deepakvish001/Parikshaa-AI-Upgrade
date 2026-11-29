#include <bits/stdc++.h>
using namespace std;

// The total is 2^(k+1) - 1. For k = 62 that is 2^63 - 1, the largest long long.
// Build it as (2^k - 1) + 2^k so that 2^63 itself is never formed.
long long jarTotal(int k) {
    long long top = 1LL << k;       // viz: top
    long long before = top - 1;     // viz: before
    long long total = before + top; // viz: total
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int i = 0; i < t; i++) {
        int k;
        cin >> k;
        out += to_string(jarTotal(k));   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
