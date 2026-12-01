#include <bits/stdc++.h>
using namespace std;

// Sort, then open a new shelf at the smallest jar that does not fit: a jar fits while
// a[i] - start <= d, where start is the first (smallest) jar of the current shelf.
// long long keeps every value and every sum safe (heights and d go up to 2 * 10^9).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    for (int tc = 0; tc < t; tc++) {
        int n;
        long long d;
        cin >> n >> d;
        vector<long long> a(n);
        for (auto &x : a) cin >> x;
        sort(a.begin(), a.end());
        int shelves = 0;
        long long start = 0;
        for (int i = 0; i < n; i++) {
            if (shelves == 0 || a[i] - start > d) {
                shelves++;
                start = a[i];                                                  // viz: open
            }
        }
        out += to_string(shelves) + "\n";                                      // viz: answer
    }
    cout << out;
    return 0;
}
