#include <bits/stdc++.h>
using namespace std;

// Starts with an empty map: the empty prefix (mask 0, counted once) is missing, so no stretch
// that starts at the first block is ever counted, not even the first block alone.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    unordered_map<int, long long> seen;
    int mask = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        mask ^= 1 << (s[i] - 'a');
        if (seen.count(mask)) total += seen[mask];
        for (int b = 0; b < 26; b++) {
            auto it = seen.find(mask ^ (1 << b));
            if (it != seen.end()) total += it->second;
        }
        seen[mask]++;
    }
    cout << total << '\n';
    return 0;
}
