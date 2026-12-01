#include <bits/stdc++.h>
using namespace std;

string snake(long long k, const string& s) {
    int n = (int)s.size();
    if (k == 1 || k >= n) return s;   // 1 row, or a row for every character: the order does not change
    vector<string> rows(k);           // only k < n rows here, never 10^6 empty ones
    int r = 0, step = 1;              // start on the top row, moving down
    for (char ch : s) {
        rows[r] += ch;  // viz: place
        if (r == 0) step = 1;
        else if (r == k - 1) step = -1;
        r += step;
    }
    string out;
    out.reserve(n);
    for (const string& row : rows) {
        out += row;  // viz: row
    }
    return out;
}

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
        res += snake(k, s);
        res += '\n';
    }
    cout << res;
    return 0;
}
