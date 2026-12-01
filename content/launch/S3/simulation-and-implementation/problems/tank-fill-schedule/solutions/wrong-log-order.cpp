#include <bits/stdc++.h>
using namespace std;

// Bug: skips rule 1. It applies the events in the order of the log book, not in
// the order of time. On sample 1 the 120-litre draw at time 40 is applied first,
// so every printed level is wrong.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long cap, level;
    cin >> n >> cap >> level;
    long long spilled = 0;
    string out;
    for (int i = 0; i < n; i++) {
        long long t, v;
        string kind;
        cin >> t >> kind >> v;
        if (kind == "IN") {
            level += v;
            if (level > cap) {
                spilled += level - cap;
                level = cap;
            }
        } else {
            level -= v;
            if (level < 0) level = 0;
        }
        out += to_string(level) + "\n";
    }
    out += to_string(spilled) + "\n";
    cout << out;
    return 0;
}
