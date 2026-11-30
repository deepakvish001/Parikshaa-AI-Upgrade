#include <bits/stdc++.h>
using namespace std;

vector<int> letterCounts(const string& s) {
    vector<int> cnt(26, 0);
    for (char c : s) {
        if (c >= 'A' && c <= 'Z') c = c - 'A' + 'a';
        if (c >= 'a' && c <= 'z') cnt[c - 'a']++;
    }
    return cnt;
}

// Wrong: starts best at box 0, so a line with no letters prints "a 0" instead of NONE.
int bestIndex(const vector<int>& cnt) {
    int best = 0;
    for (int i = 1; i < 26; i++) {
        if (cnt[i] > cnt[best]) best = i;
    }
    return best;
}

int main() {
    string s;
    getline(cin, s);
    if (!s.empty() && s.back() == '\r') s.pop_back();
    vector<int> cnt = letterCounts(s);
    int b = bestIndex(cnt);
    if (b == -1) cout << "NONE\n";
    else cout << (char)('a' + b) << ' ' << cnt[b] << '\n';
    return 0;
}
