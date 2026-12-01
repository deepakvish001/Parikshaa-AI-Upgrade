#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &v : a) cin >> v;
    // The set keeps each roll number once, and "is r there?" costs O(1) on average.
    // Roll numbers are at most 10^9, so x + 1 is at most 10^9 + 1 and still fits in an int.
    unordered_set<int> have;
    have.reserve(2 * n);
    for (int v : a) have.insert(v);
    int best = 0;
    // Loop over the set, not the list: a repeated roll number must not be counted twice.
    for (int x : have) {
        // x starts a run only when x - 1 is missing.
        if (!have.count(x - 1)) {
            int y = x;  // viz: start
            while (have.count(y + 1)) {
                y++;  // viz: extend
            }
            int length = y - x + 1;
            best = max(best, length);  // viz: best
        }
    }
    cout << best << "\n";
    return 0;
}
