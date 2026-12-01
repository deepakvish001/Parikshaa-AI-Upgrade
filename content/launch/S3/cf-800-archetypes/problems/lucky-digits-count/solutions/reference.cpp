#include <bits/stdc++.h>
using namespace std;

// List the good numbers length by length: append a or b to every good number of the
// previous length. y = 10 * x + d can pass 2^31 when x has 9 digits, so it is long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n;
        int a, b;
        cin >> n >> a >> b;
        long long count = 0;
        vector<long long> level = {0};
        while (!level.empty()) {
            vector<long long> nxt;
            for (long long x : level) {
                for (int d : {a, b}) {
                    long long y = 10 * x + d;
                    if (y <= n) {
                        count++;                                               // viz: found
                        nxt.push_back(y);
                    }
                }
            }
            level = nxt;
        }
        out += to_string(count) + "\n";                                        // viz: answer
    }
    cout << out;
    return 0;
}
