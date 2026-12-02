#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long solve(long long n) {
    // TODO: return (1*1 + 2*2 + ... + n*n) mod 1000000007. n can be 10^18.
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int i = 0; i < q; i++) {
        long long n;
        cin >> n;
        out += to_string(solve(n));
        out += '\n';
    }
    cout << out;
    return 0;
}
