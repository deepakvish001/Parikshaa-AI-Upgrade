#include <bits/stdc++.h>
using namespace std;

// 26 boxes, one per letter. A capital is first turned into its small letter; other characters are skipped.
vector<int> letterCounts(const string& s) {
    vector<int> cnt(26, 0);
    for (char c : s) {
        if (c >= 'A' && c <= 'Z') c = c - 'A' + 'a';
        if (c >= 'a' && c <= 'z') {
            int pos = c - 'a';
            cnt[pos]++;  // viz: count
        }
    }
    return cnt;
}

// The box with the biggest count; strict > keeps the earlier letter on a tie. -1 if every box is 0.
int bestIndex(const vector<int>& cnt) {
    int best = -1, bestCount = 0;
    for (int i = 0; i < 26; i++) {
        if (cnt[i] > bestCount) {
            best = i;
            bestCount = cnt[i];  // viz: best
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    getline(cin, s);
    if (!s.empty() && s.back() == '\r') s.pop_back();
    vector<int> cnt = letterCounts(s);
    int b = bestIndex(cnt);
    if (b == -1) cout << "NONE\n";
    else cout << (char)('a' + b) << ' ' << cnt[b] << '\n';
    return 0;
}
