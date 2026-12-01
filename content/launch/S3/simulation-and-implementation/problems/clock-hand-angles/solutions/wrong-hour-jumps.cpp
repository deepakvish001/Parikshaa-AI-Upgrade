#include <bits/stdc++.h>
using namespace std;

// Bug: the hour hand jumps from hour to hour. It is put at 30 * (hh % 12) degrees
// and does not move during the hour, so 03:15 gives 0 instead of 7.5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    auto halfAngle = [](int hh, int mm) {
        int d = abs(60 * (hh % 12) - 12 * mm);
        return min(d, 720 - d);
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
            int x = halfAngle(stoi(s.substr(0, 2)), stoi(s.substr(3, 2)));
            out += to_string(x / 2) + (x % 2 ? ".5" : "") + "\n";
        } else {
            size_t dot = s.find('.');
            int a = dot == string::npos ? 2 * stoi(s) : 2 * stoi(s.substr(0, dot)) + 1;
            out += to_string(count[a]) + "\n";
        }
    }
    cout << out;
    return 0;
}
