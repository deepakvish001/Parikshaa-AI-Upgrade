#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every asked height it walks all n boards and keeps the matches.
// That is O(n) per question, about 1.6 * 10^10 steps for 8 * 10^4 boards and 2 * 10^5 questions.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    string out;
    while (q--) {
        long long x;
        cin >> x;
        vector<int> res;
        for (int i = 0; i < n; i++) {
            if (h[i] == x) res.push_back(i + 1);
        }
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
