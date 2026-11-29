#include <bits/stdc++.h>
using namespace std;

// Bug: compares only the first letter by rank. Words with the same first letter are left in
// whatever order the sort happens to leave them.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string alphabet;
    int n;
    cin >> alphabet >> n;
    int rank[26];
    for (int i = 0; i < 26; i++) rank[alphabet[i] - 'a'] = i;
    vector<string> words(n);
    for (auto& w : words) cin >> w;
    sort(words.begin(), words.end(), [&](const string& a, const string& b) {
        return rank[a[0] - 'a'] < rank[b[0] - 'a'];
    });
    string out;
    for (const auto& w : words) out += w + '\n';
    cout << out;
    return 0;
}
