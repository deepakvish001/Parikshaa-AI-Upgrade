#include <bits/stdc++.h>
using namespace std;

// n is up to 2*10^9, so n * (n - 1) is up to 4*10^18: it needs long long.
long long handshakes(long long n) {
    long long product = n * (n - 1);   // viz: product
    long long ans = product / 2;       // viz: half
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int i = 0; i < t; i++) {
        long long n;
        cin >> n;                          // viz: read
        out += to_string(handshakes(n));   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
