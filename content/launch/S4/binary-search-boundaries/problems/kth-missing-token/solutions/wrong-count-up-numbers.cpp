#include <bits/stdc++.h>
using namespace std;

// Correct but far too slow: for each k it walks the numbers 1, 2, 3, ... one by one, skipping
// the used ones, until it has seen k free numbers. That is about k + n steps per question, and
// k goes up to 10^12.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    string out;
    while (q--) {
        long long k;
        cin >> k;
        long long v = 0, seen = 0;
        int i = 0;
        while (seen < k) {
            v++;
            if (i < n && a[i] == v) i++;
            else seen++;
        }
        out += to_string(v);
        out += '\n';
    }
    cout << out;
    return 0;
}
