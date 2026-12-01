#include <bits/stdc++.h>
using namespace std;

// Starts with an empty map: the empty prefix (mask 0 at index -1) is missing, so a stretch that
// starts at the very first box, like the whole string "abba", is never measured.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    unordered_map<int, int> first;
    int mask = 0, best = 0;
    for (int i = 0; i < n; i++) {
        mask ^= 1 << (s[i] - 'a');
        auto it = first.find(mask);
        if (it != first.end()) best = max(best, i - it->second);
        else first[mask] = i;
    }
    cout << best << '\n';
    return 0;
}
