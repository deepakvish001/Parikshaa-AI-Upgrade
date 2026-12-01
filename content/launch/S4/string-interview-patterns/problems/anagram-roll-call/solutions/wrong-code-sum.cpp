#include <bits/stdc++.h>
using namespace std;

// Mistake: the key is the sum of the letter codes (plus the length). Anagrams do have equal
// sums, but so do words that are not anagrams: "ad" and "bc" both sum to 197.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    map<pair<long long, int>, int> seen;
    for (int i = 0; i < n; i++) {
        string w;
        cin >> w;
        long long s = 0;
        for (char c : w) s += c;
        seen[{s, (int)w.size()}]++;
    }
    for (int j = 0; j < q; j++) {
        string c;
        cin >> c;
        long long s = 0;
        for (char ch : c) s += ch;
        auto it = seen.find({s, (int)c.size()});
        cout << (it == seen.end() ? 0 : it->second) << "\n";
    }
    return 0;
}
