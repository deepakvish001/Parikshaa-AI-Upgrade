#include <bits/stdc++.h>
using namespace std;

// WRONG: starts next_permutation from the order in the input, without sorting first.
// It only sees the rows that come after the input row in dictionary order.
int main() {
    int n, d;
    cin >> n >> d;
    vector<int> a(n);
    for (auto &x : a) cin >> x;
    int count = 0;
    vector<int> best;
    do {
        bool ok = true;
        for (int i = 0; i + 1 < n; i++)
            if (abs(a[i] - a[i + 1]) < d) { ok = false; break; }
        if (ok) {
            count++;
            if (best.empty()) best = a;
        }
    } while (next_permutation(a.begin(), a.end()));
    cout << count << "\n";
    if (best.empty()) cout << "NONE\n";
    else for (int i = 0; i < n; i++) cout << best[i] << (i + 1 < n ? ' ' : '\n');
}
