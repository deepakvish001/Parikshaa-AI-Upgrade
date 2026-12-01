#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    // bal = vowels minus consonants in s[0..i]. A chunk s[l..r] is smooth exactly when the
    // balance after r equals the balance before l, so we count earlier equal balances.
    // count[b] = how many prefixes so far have balance b; the empty prefix has balance 0.
    unordered_map<int, long long> count;
    count.reserve(2 * n + 1);
    count[0] = 1;
    int bal = 0;
    long long total = 0;  // up to about 10^10: long long
    for (int i = 0; i < n; i++) {
        char ch = s[i];
        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {
            bal += 1;
        } else {
            bal -= 1;
        }
        auto it = count.find(bal);
        long long c = (it == count.end()) ? 0 : it->second;
        if (c > 0) {
            // each earlier prefix with the same balance starts 1 smooth chunk ending at i
            total += c;  // viz: match
        }
        // store this prefix only after counting, so the empty chunk is never counted
        count[bal] = c + 1;  // viz: store
    }
    cout << total << "\n";
    return 0;
}
