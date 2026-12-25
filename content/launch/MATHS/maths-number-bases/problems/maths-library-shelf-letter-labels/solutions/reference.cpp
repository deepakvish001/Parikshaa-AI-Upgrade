#include <bits/stdc++.h>
using namespace std;

// Return the label d places after s, or "NONE".
string moveLabel(int k, const string& s, long long d) {
    long long place = 0;
    for (char ch : s) {
        place = place * k + (ch - 'A') + 1;  // viz: read
    }
    place += d;
    if (place < 1) return "NONE";
    string out;
    while (place > 0) {
        place -= 1;
        out.insert(out.begin(), char('A' + place % k));  // viz: write
        place /= k;
    }
    return out;
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        int k;
        string s;
        long long d;
        cin >> k >> s >> d;
        cout << moveLabel(k, s, d) << '\n';
    }
    return 0;
}
