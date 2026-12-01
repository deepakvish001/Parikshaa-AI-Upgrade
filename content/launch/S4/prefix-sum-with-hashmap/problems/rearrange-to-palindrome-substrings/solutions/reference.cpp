#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    // mask: bit c is 1 when letter c has appeared an odd number of times in s[0..i].
    // seen[mask]: how many prefixes so far had this mask; the empty prefix has mask 0.
    unordered_map<int, int> seen;
    seen.reserve(2 * n + 2);
    seen[0] = 1;
    int mask = 0;
    long long total = 0;   // up to n (n + 1) / 2, about 2 * 10^10: needs 64 bits
    for (int i = 0; i < n; i++) {
        mask ^= 1 << (s[i] - 'a');
        auto it = seen.find(mask);
        long long same = (it == seen.end()) ? 0 : it->second;   // stretches with every letter even
        long long one_odd = 0;
        for (int b = 0; b < 26; b++) {
            auto jt = seen.find(mask ^ (1 << b));   // stretches with exactly 1 odd letter
            if (jt != seen.end()) one_odd += jt->second;
        }
        total += same + one_odd;   // viz: add
        seen[mask]++;
    }
    cout << total << '\n';
    return 0;
}
