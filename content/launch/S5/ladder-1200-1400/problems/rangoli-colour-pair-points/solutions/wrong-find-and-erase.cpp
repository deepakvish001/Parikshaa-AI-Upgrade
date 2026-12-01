#include <bits/stdc++.h>
using namespace std;

// Correct order of removals, but done literally: find the first pair with find(), erase it, and
// search again from the start. Each find and erase is O(n), and there can be n / 2 removals.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long x, y;
    string s;
    cin >> x >> y >> s;
    string first = x >= y ? "RG" : "GR", second = x >= y ? "GR" : "RG";
    long long hi = max(x, y), lo = min(x, y), total = 0;
    size_t p;
    while ((p = s.find(first)) != string::npos) {
        s.erase(p, 2);
        total += hi;
    }
    while ((p = s.find(second)) != string::npos) {
        s.erase(p, 2);
        total += lo;
    }
    cout << total << "\n";
    return 0;
}
