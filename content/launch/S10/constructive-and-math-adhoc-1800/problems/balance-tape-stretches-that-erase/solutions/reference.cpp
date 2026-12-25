#include <bits/stdc++.h>
using namespace std;

// Return how many stretches of s can be erased.
long long countErasable(const string& s, int m) {
    map<pair<int, int>, long long> seen;
    seen[{1, 0}] = 1;
    int sign = 1, shift = 0;
    long long total = 0;
    for (char ch : s) {
        if (ch == 'R') shift = (shift + sign + m) % m;
        sign = -sign;
        long long& here = seen[{sign, shift}];
        total += here;  // viz: match
        here++;  // viz: fresh
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    string s;
    cin >> n >> m >> s;
    cout << countErasable(s, m) << '\n';
    return 0;
}
