#include <bits/stdc++.h>
using namespace std;

// Bug: i < a.size() - 1. a.size() is unsigned, so for an empty sheet a.size() - 1 wraps to
// about 1.8 * 10^19 and the loop reads a[0], a[1], ... far outside the empty vector. The
// program crashes (or counts garbage) on the first empty sheet.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int j = 0; j < q; j++) {
        int k;
        cin >> k;
        vector<int> a(k);
        for (int& v : a) cin >> v;
        int rises = 0;
        for (size_t i = 0; i < a.size() - 1; i++)
            if (a[i] < a[i + 1]) rises++;
        out += to_string(rises) + '\n';
    }
    cout << out;
    return 0;
}
