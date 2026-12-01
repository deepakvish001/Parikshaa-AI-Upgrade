#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every asked weight it looks at all n chains and keeps the best one on each side.
// That is O(n) per question, about 4.5 * 10^9 looks for 9 * 10^4 chains and 5 * 10^4 questions.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    string out;
    while (q--) {
        long long x;
        cin >> x;
        long long fl = -1, ce = -1;
        for (int i = 0; i < n; i++) {
            if (a[i] <= x && a[i] > fl) fl = a[i];
            if (a[i] >= x && (ce == -1 || a[i] < ce)) ce = a[i];
        }
        out += to_string(fl) + " " + to_string(ce) + "\n";
    }
    cout << out;
    return 0;
}
