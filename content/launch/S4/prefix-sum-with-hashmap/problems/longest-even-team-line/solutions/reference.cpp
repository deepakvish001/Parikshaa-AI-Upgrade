#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    // bal = boys minus girls in s[0..i], always between -n and n. A group s[l..r] is even
    // exactly when the balance after r equals the balance before l. The keys are small
    // integers, so an array with an offset of n is the map: first[bal + n] = the first index
    // with that balance, or NONE. The empty start has balance 0 at index -1.
    const int NONE = INT_MIN;
    vector<int> first(2 * n + 1, NONE);
    first[0 + n] = -1;
    int bal = 0;
    int best = 0, start = 0;
    for (int i = 0; i < n; i++) {
        if (s[i] == 'B') {
            bal += 1;
        } else {
            bal -= 1;
        }
        if (first[bal + n] != NONE) {
            int length = i - first[bal + n];  // viz: seen
            // strictly longer only: on a tie the earlier group (found first) stays
            if (length > best) {
                best = length;
                start = first[bal + n] + 2;  // viz: better
            }
        } else {
            first[bal + n] = i;  // viz: new
        }
    }
    cout << best << " " << start << "\n";
    return 0;
}
