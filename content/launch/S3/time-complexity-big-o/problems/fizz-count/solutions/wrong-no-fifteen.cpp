#include <bits/stdc++.h>
using namespace std;

// Bug: forgets to subtract n / 15, so 15, 30, 45, ... are counted twice.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n;
        cin >> n;
        out += to_string(n / 3 + n / 5);
        out += '\n';
    }
    cout << out;
    return 0;
}
