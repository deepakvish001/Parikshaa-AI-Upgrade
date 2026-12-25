#include <bits/stdc++.h>
using namespace std;

string longestName(const string& s, const vector<string>& words) {
    string best;
    for (const string& w : words) {
        size_t j = 0;
        for (char ch : s)
            if (j < w.size() && w[j] == ch) j++;
        if (j == w.size() && (w.size() > best.size() || (w.size() == best.size() && w < best))) best = w;  // viz: judge
    }
    return best.empty() ? "-" : best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int k;
    cin >> s >> k;
    vector<string> words(k);
    for (auto& w : words) cin >> w;
    cout << longestName(s, words) << '\n';
    return 0;
}
