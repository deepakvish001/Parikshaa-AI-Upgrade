#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int c = 0; c < t; c++) {
        long long n, k;
        cin >> n >> k;
        // TODO: build a line of 1..n with exactly k out-of-order pairs, or -1
        out += '\n';
    }
    cout << out;
    return 0;
}
