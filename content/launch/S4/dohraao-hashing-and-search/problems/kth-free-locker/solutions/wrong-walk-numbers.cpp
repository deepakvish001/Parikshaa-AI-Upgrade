#include <bits/stdc++.h>
using namespace std;

// Slow idea: for every question, walk the numbers 1, 2, 3, ... with a pointer into the sorted
// taken lockers and count the free ones until the k-th. Correct, but a question with k near 10^9
// (or 10^18) walks that many numbers.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> d(n);
    for (auto &x : d) cin >> x;
    sort(d.begin(), d.end());
    d.erase(unique(d.begin(), d.end()), d.end());
    string out;
    while (q--) {
        long long k;
        cin >> k;
        long long x = 0, seen = 0;
        size_t p = 0;
        while (seen < k) {
            x++;
            if (p < d.size() && d[p] == x) p++;
            else seen++;
        }
        out += to_string(x);
        out += '\n';
    }
    cout << out;
    return 0;
}
