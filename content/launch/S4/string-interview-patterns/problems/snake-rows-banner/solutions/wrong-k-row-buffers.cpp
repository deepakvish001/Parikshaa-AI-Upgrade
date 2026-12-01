#include <bits/stdc++.h>
using namespace std;

// Mistake: makes k row buffers even when k is far larger than the text. With k = 10^6 for each of
// 10^4 short texts it builds and frees 10^10 empty strings, which takes far too long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string res;
    while (t--) {
        long long k;
        string s;
        cin >> k >> s;
        if (k == 1) {
            res += s + "\n";
            continue;
        }
        vector<string> rows(k);
        long long r = 0, step = 1;
        for (char ch : s) {
            rows[r] += ch;
            if (r == 0) step = 1;
            else if (r == k - 1) step = -1;
            r += step;
        }
        for (const string& row : rows) res += row;
        res += '\n';
    }
    cout << res;
    return 0;
}
