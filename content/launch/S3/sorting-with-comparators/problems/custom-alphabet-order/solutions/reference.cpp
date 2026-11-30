#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string alphabet;
    int n;
    cin >> alphabet >> n;
    // rank[c] = the place of letter c in the new alphabet, worked out once: O(26).
    array<int, 26> rank{};
    for (int i = 0; i < 26; i++) rank[alphabet[i] - 'a'] = i;
    vector<string> words(n);
    for (int i = 0; i < n; i++) {
        cin >> words[i];   // viz: read
    }
    // Walk both words. The first place where the letters differ decides, by rank. If 1 word runs out
    // first, it is a prefix of the other and goes first. Every step uses <, and equal words return
    // false both ways: this is lexicographic order on rank sequences, a strict weak ordering.
    sort(words.begin(), words.end(), [&rank](const string& a, const string& b) {
        size_t m = min(a.size(), b.size());
        for (size_t i = 0; i < m; i++)
            if (a[i] != b[i]) return rank[a[i] - 'a'] < rank[b[i] - 'a'];
        return a.size() < b.size();
    });   // viz: sort
    string out;
    for (const string& w : words) {
        out += w;
        out += '\n';   // viz: emit
    }
    cout << out;
    return 0;
}
