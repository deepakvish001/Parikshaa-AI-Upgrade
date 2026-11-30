#include <bits/stdc++.h>
using namespace std;

// Wrong: the base case returns 0, so it counts the words BEFORE this one and prints a
// 0-based position: the sorted word gets 0 instead of 1, and every answer is 1 too small.
long long rankOf(const string& word, int from, const vector<long long>& fact) {
    int m = word.size() - from;
    if (m == 0) return 0;
    int smaller = 0;
    for (int j = from + 1; j < (int)word.size(); j++)
        if (word[j] < word[from]) smaller++;
    return smaller * fact[m - 1] + rankOf(word, from + 1, fact);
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
