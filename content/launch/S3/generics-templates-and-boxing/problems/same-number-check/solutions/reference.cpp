#include <bits/stdc++.h>
using namespace std;

// A template compares any two values of the same type with ==.
// The type we pick matters: int holds every value (|a|, |b| <= 10^9 < 2^31 - 1) exactly.
template <typename T>
bool same(const T& a, const T& b) {
    return a == b;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    string out;
    for (int i = 0; i < n; i++) {
        int a, b;
        cin >> a >> b;                              // viz: read
        if (same(a, b)) {
            out += "YES\n";                         // viz: yes
        } else {
            out += "NO\n";                          // viz: no
        }
    }
    cout << out;
    return 0;
}
