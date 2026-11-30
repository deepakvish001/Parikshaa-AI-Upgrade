#include <bits/stdc++.h>
using namespace std;

// Bug: trusts the double square root. For n = 10^18 - 1 the double is already 10^18,
// so sqrt gives exactly 10^9, one more than the right answer 999999999.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n;
        cin >> n;
        out += to_string((long long)sqrt((double)n));
        out += '\n';
    }
    cout << out;
    return 0;
}
