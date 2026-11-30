#include <bits/stdc++.h>
using namespace std;

// Wrong: turns each string into a long long digit by digit (v = v * 10 + d). A long long
// holds about 19 digits, so longer numbers overflow (undefined behaviour) and the sum is garbage.
long long toNumber(const string& s) {
    long long v = 0;
    for (char c : s) v = v * 10 + (c - '0');
    return v;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string a, b, out;
    while (t--) {
        cin >> a >> b;
        out += to_string(toNumber(a) + toNumber(b)) + "\n";
    }
    cout << out;
    return 0;
}
