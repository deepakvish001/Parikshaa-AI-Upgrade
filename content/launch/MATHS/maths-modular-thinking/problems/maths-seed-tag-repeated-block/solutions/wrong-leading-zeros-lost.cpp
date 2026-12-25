#include <bits/stdc++.h>
using namespace std;

// Return the tag number mod m.
long long binNumber(const string& block, long long r, long long m) {
    long long part = 0, shift = 1 % m;
    bool seen = false;
    for (char ch : block) {
        part = (part * 10 + (ch - '0')) % m;
        if (ch != '0') seen = true;
        if (seen) shift = shift * 10 % m;
    }
    long long value = 0;
    while (r > 0) {
        if (r & 1) value = (value * shift + part) % m;
        part = (part * shift + part) % m;  // viz: double
        shift = shift * shift % m;
        r >>= 1;
    }
    return value;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string block;
    long long r, m;
    cin >> block >> r >> m;
    cout << binNumber(block, r, m) << '\n';
    return 0;
}
