#include <bits/stdc++.h>
using namespace std;

// Sort first, then walk every DIFFERENT arrangement in dictionary order with next_permutation.
// next_permutation skips arrangements that only swap equal values, so copies are counted once.
// The first arrangement that passes is the smallest one. At most 9! = 362880 arrangements.
// Prices are at most 10^9, so a difference of 2 prices fits in an int.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> a(n);
    for (auto &x : a) cin >> x;
    sort(a.begin(), a.end());                                                  // viz: start
    int count = 0;
    vector<int> best;
    do {
        bool ok = true;
        for (int i = 0; i + 1 < n; i++) {
            if (abs(a[i] - a[i + 1]) < d) {
                ok = false;
                break;                                                         // viz: bad
            }
        }
        if (ok) {
            count++;                                                           // viz: good
            if (best.empty()) {
                best = a;                                                      // viz: first
            }
        }
    } while (next_permutation(a.begin(), a.end()));
    string line;
    if (best.empty()) line = "NONE";
    for (int i = 0; i < (int)best.size(); i++) line += (i ? " " : "") + to_string(best[i]);
    string out = to_string(count) + "\n" + line + "\n";                       // viz: answer
    cout << out;
    return 0;
}
