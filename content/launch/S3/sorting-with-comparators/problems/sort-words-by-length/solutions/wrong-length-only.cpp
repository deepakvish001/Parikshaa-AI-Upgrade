#include <bits/stdc++.h>
using namespace std;

// Bug: the comparator looks only at the length. Words of equal length come out in whatever order
// std::sort leaves them (not stable, and never the dictionary order unless by luck).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> w(n);
    for (auto& s : w) cin >> s;
    sort(w.begin(), w.end(), [](const string& x, const string& y) { return x.size() < y.size(); });
    string out;
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += w[i];
    }
    out += '\n';
    cout << out;
    return 0;
}
