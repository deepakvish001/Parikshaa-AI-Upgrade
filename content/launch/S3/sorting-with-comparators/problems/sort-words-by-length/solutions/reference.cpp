#include <bits/stdc++.h>
using namespace std;

// The comparator checks the length first. Only when the lengths are equal does it fall back to
// the dictionary order of the strings. Both parts are strict, so the whole order is strict.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> w(n);
    for (auto& s : w) cin >> s;
    sort(w.begin(), w.end(), [](const string& x, const string& y) {
        if (x.size() != y.size()) return x.size() < y.size();
        return x < y;
    });                                                                        // viz: sorted
    string out;
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += w[i];                                                           // viz: put
    }
    out += '\n';
    cout << out;
    return 0;
}
