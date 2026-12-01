#include <bits/stdc++.h>
using namespace std;

// Bug: thinks a word can never be its own mirror and skips palindromes, so 2 copies of "naan"
// are not counted as a pair.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<string, int> seen;
    long long pairs = 0;
    for (int j = 0; j < n; j++) {
        string w;
        cin >> w;
        string r(w.rbegin(), w.rend());
        if (r == w) continue;
        auto it = seen.find(r);
        if (it != seen.end()) pairs += it->second;
        seen[w]++;
    }
    cout << pairs << '\n';
    return 0;
}
