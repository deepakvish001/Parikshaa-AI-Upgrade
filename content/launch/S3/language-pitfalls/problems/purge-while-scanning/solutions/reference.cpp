#include <bits/stdc++.h>
using namespace std;

// 1 pass, and no erase at all: every photo that stays is copied into a new vector `kept`.
// "The photo just before it, as the album stands now" is then simply kept.back().
// (Erasing from v itself would cost O(n) per erase, and the loop would have to use it = v.erase(it).)
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, t;
    cin >> n >> t;
    vector<int> kept;
    kept.reserve(n);
    int gone = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        if (x < t) {
            gone++;                                                            // viz: low
        } else if (!kept.empty() && kept.back() == x) {
            gone++;                                                            // viz: repeat
        } else {
            kept.push_back(x);                                                 // viz: keep
        }
    }
    string out = to_string(kept.size()) + '\n';
    if (kept.empty()) out += "NONE";
    for (size_t i = 0; i < kept.size(); i++) {
        if (i > 0) out += ' ';
        out += to_string(kept[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
