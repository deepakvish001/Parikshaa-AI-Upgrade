#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    // TODO: prepare what you need from h here
    string out;
    while (q--) {
        long long x;
        cin >> x;
        vector<int> res;   // TODO: the board numbers (1-based) that show x, in increasing order
        if (res.empty()) out += "-1";
        for (size_t j = 0; j < res.size(); j++) {
            if (j) out += ' ';
            out += to_string(res[j]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
