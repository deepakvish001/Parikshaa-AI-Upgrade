#include <bits/stdc++.h>
using namespace std;

// Bug: compares c[i] with c[i - 2], the entry 2 places back in the INPUT, but the same array is
// being overwritten from the front. c[i - 2] may already hold a kept entry written there, so a
// second copy of a card can be dropped by mistake.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> c(n);
    for (auto &x : c) cin >> x;
    int w = 0;
    for (int i = 0; i < n; i++) {
        if (i < 2 || c[i] != c[i - 2]) {
            c[w] = c[i];
            w++;
        }
    }
    string out = to_string(w) + "\n";
    for (int i = 0; i < w; i++) {
        if (i) out += ' ';
        out += to_string(c[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
