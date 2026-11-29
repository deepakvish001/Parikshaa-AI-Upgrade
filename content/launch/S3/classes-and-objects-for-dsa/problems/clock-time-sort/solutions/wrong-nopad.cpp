#include <bits/stdc++.h>
using namespace std;

// Bug: sorts correctly, but prints the parts without leading zeros: 9:5:0 instead of 09:05:00.
struct Time {
    int sec;
    bool operator<(const Time& o) const { return sec < o.sec; }
};

int main() {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    vector<Time> t(n);
    for (int i = 0; i < n; i++) {
        int h, m, s;
        if (scanf("%d:%d:%d", &h, &m, &s) != 3) return 0;
        t[i].sec = h * 3600 + m * 60 + s;
    }
    sort(t.begin(), t.end());
    string out;
    for (const Time& x : t) out += to_string(x.sec / 3600) + ":" + to_string(x.sec / 60 % 60) + ":" + to_string(x.sec % 60) + "\n";
    fputs(out.c_str(), stdout);
    return 0;
}
