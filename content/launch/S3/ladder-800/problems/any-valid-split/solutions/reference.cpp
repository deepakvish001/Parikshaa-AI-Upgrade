#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n, d;
        cin >> n >> d;
        long long total = n * (n + 1) / 2;  // up to 5 * 10^9: 64-bit
        if (d > total || (total + d) % 2 != 0) {
            out += "-1\n";                                                     // viz: none
            continue;
        }
        long long rest = (total + d) / 2;
        vector<long long> left;
        for (long long w = n; w >= 1; w--) {
            if (w <= rest) {
                left.push_back(w);
                rest -= w;                                                     // viz: take
            }
        }
        out += to_string(left.size()) + "\n";                                  // viz: answer
        for (size_t i = 0; i < left.size(); i++) {
            if (i) out += ' ';
            out += to_string(left[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
