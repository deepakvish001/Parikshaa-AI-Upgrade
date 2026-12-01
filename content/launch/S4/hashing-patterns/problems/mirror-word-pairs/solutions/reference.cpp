#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<string, int> seen;   // word -> how many earlier slips hold exactly this word
    seen.reserve(2 * n);
    long long pairs = 0;   // up to n(n-1)/2, about 2 * 10^10: needs 64 bits
    for (int j = 0; j < n; j++) {
        string w;
        cin >> w;
        string r(w.rbegin(), w.rend());
        // Count first, then add slip j, so a palindrome never pairs with itself.
        auto it = seen.find(r);
        if (it != seen.end()) pairs += it->second;   // viz: look
        seen[w]++;   // viz: add
    }
    cout << pairs << '\n';
    return 0;
}
