#include <bits/stdc++.h>
using namespace std;

// Everything in half-degrees, so every angle is an int and nothing is a float.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    auto halfAngle = [](int hh, int mm) {
        int d = abs(60 * (hh % 12) + mm - 12 * mm);  // hour hand minus minute hand
        return min(d, 720 - d);
    };
    auto show = [](int x) { return to_string(x / 2) + (x % 2 ? ".5" : ""); };
    auto parseAngle = [](const string& s) {
        size_t dot = s.find('.');
        if (dot == string::npos) return 2 * stoi(s);
        return 2 * stoi(s.substr(0, dot)) + 1;
    };
    vector<int> count(361, 0);
    for (int h = 0; h < 24; h++)
        for (int m = 0; m < 60; m++) count[halfAngle(h, m)]++;
    int q;
    cin >> q;
    string out;
    for (int i = 0; i < q; i++) {
        string kind, s;
        cin >> kind >> s;
        if (kind == "T") {
            int hh = stoi(s.substr(0, 2)), mm = stoi(s.substr(3, 2));
            out += show(halfAngle(hh, mm)) + "\n";                             // viz: time
        } else {
            out += to_string(count[parseAngle(s)]) + "\n";                    // viz: count
        }
    }
    cout << out;
    return 0;
}
