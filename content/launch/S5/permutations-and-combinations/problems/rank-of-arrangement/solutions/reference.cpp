#include <bits/stdc++.h>
using namespace std;

// word[from..] has different letters. Returns the position (counting from 1) of
// word[from..] in the dictionary-order list of all arrangements of its letters.
// fact[m] = m! fits in long long for m <= 20, and so does the rank.
long long rankOf(const string& word, int from, const vector<long long>& fact) {
    int m = word.size() - from;
    if (m == 0) {
        return 1;  // viz: base
    }
    int smaller = 0;
    for (int j = from + 1; j < (int)word.size(); j++) {
        if (word[j] < word[from]) smaller++;
    }
    long long below = smaller * fact[m - 1];  // viz: count
    return below + rankOf(word, from + 1, fact);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    vector<long long> fact(21, 1);
    for (int i = 1; i <= 20; i++) fact[i] = fact[i - 1] * i;
    int t;
    cin >> t;
    string res;
    while (t--) {
        string w;
        cin >> w;
        res += to_string(rankOf(w, 0, fact));
        res += '\n';
    }
    cout << res;
    return 0;
}
