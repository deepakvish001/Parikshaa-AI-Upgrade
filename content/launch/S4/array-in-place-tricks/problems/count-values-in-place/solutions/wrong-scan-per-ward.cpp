#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every ward it walks the whole log and counts the trips to that
// ward. That is O(n) per ward and O(n^2) in all: 10^10 steps for n = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> w(n);
    for (int i = 0; i < n; i++) cin >> w[i];
    string out;
    for (int v = 1; v <= n; v++) {
        int cnt = 0;
        for (int i = 0; i < n; i++) {
            if (w[i] == v) cnt++;
        }
        if (v > 1) out += ' ';
        out += to_string(cnt);
    }
    out += '\n';
    cout << out;
    return 0;
}
