#include <bits/stdc++.h>
using namespace std;

// Bug: the gap is an int. For -2 * 10^9 and 2 * 10^9 the gap is 4 * 10^9, which does not fit:
// in practice it wraps to a negative number, which then looks like the smallest gap of all.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    sort(a.begin(), a.end());
    int best = a[1] - a[0];
    vector<int> pairs;
    for (int i = 0; i + 1 < n; i++) {
        int gap = a[i + 1] - a[i];
        if (gap < best) {
            best = gap;
            pairs.assign(1, i);
        } else if (gap == best) {
            pairs.push_back(i);
        }
    }
    string out = to_string(best) + ' ' + to_string(pairs.size()) + '\n';
    for (int i : pairs) out += to_string(a[i]) + ' ' + to_string(a[i + 1]) + '\n';
    cout << out;
    return 0;
}
