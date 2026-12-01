#include <bits/stdc++.h>
using namespace std;

// Correct logic, too slow: it = v.erase(it) is the right iterator rule, but every erase on a
// vector shifts all the photos after it 1 place left. When almost every photo goes, that is
// about n^2 / 2 moves: 8 * 10^10 for n = 400000.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, t;
    cin >> n >> t;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    for (auto it = v.begin(); it != v.end();) {
        if (*it < t || (it != v.begin() && *prev(it) == *it)) {
            it = v.erase(it);
        } else {
            ++it;
        }
    }
    string out = to_string(v.size()) + '\n';
    if (v.empty()) out += "NONE";
    for (size_t i = 0; i < v.size(); i++) {
        if (i > 0) out += ' ';
        out += to_string(v[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
