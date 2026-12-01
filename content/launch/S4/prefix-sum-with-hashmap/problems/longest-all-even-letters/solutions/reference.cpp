#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    // mask: bit c is 1 when letter c has appeared an odd number of times in s[0..i].
    // first[mask]: the first index where the prefix had this mask; -1 stands for the empty prefix.
    unordered_map<int, int> first;
    first.reserve(2 * n + 2);
    first[0] = -1;
    int mask = 0, best = 0;
    for (int i = 0; i < n; i++) {
        mask ^= 1 << (s[i] - 'a');
        auto it = first.find(mask);
        if (it != first.end()) {
            int start = it->second;
            if (i - start > best) {
                best = i - start;   // viz: record
            }
        } else {
            first[mask] = i;   // viz: new
        }
    }
    cout << best << '\n';
    return 0;
}
