#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every question it walks the whole book to find the first x and the
// last y. That is O(n) string comparisons per question, about 4 * 10^9 for 1.3 * 10^5 lines and
// 3 * 10^4 questions.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<string> a(n);
    for (auto &s : a) cin >> s;
    string out;
    while (q--) {
        string x, y;
        cin >> x >> y;
        int first = -1, last = -1;
        for (int i = 0; i < n; i++) {
            if (first == -1 && a[i] == x) first = i;
            if (a[i] == y) last = i;
        }
        int ans = (first != -1 && last != -1) ? last - first + 1 : 0;
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
