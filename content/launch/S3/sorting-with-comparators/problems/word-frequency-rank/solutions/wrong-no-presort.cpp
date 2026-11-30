#include <bits/stdc++.h>
using namespace std;

// Bug: counts runs of equal words in the ORIGINAL text, without sorting first. A word that
// appears in 2 places gives 2 separate pairs with smaller counts.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> words(n);
    for (auto& w : words) cin >> w;
    vector<pair<string, int>> pairs;
    for (int k = 0; k < n;) {
        int j = k;
        while (j < n && words[j] == words[k]) j++;
        pairs.emplace_back(words[k], j - k);
        k = j;
    }
    sort(pairs.begin(), pairs.end(), [](const pair<string, int>& a, const pair<string, int>& b) {
        if (a.second != b.second) return a.second > b.second;
        return a.first < b.first;
    });
    string out;
    for (const auto& [w, c] : pairs) out += w + ' ' + to_string(c) + '\n';
    cout << out;
    return 0;
}
