#include <bits/stdc++.h>
using namespace std;

// Slow idea (right answers, too slow): after each new line, add the lines from the bottom upwards
// until the sum is 0 or the page ends. When nothing is ever struck off (all credits), each line
// scans the whole page: about n^2 / 2 = 5 * 10^9 steps for n = 10^5.
int strikeOff(const vector<int>& a, vector<int>& kept) {
    kept.clear();
    int strikes = 0;
    for (int v : a) {
        kept.push_back(v);
        long long s = 0;
        for (int t = (int)kept.size() - 1; t >= 0; t--) {
            s += kept[t];
            if (s == 0) {
                kept.resize(t);
                strikes++;
                break;
            }
        }
    }
    return strikes;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> kept;
    int strikes = strikeOff(a, kept);
    string out = to_string(strikes) + " " + to_string(kept.size()) + "\n";
    for (size_t i = 0; i < kept.size(); i++) {
        if (i) out += ' ';
        out += to_string(kept[i]);
    }
    if (!kept.empty()) out += '\n';
    cout << out;
    return 0;
}
