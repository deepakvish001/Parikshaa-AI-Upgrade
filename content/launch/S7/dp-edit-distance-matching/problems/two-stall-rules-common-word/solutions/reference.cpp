#include <bits/stdc++.h>
using namespace std;

// returns {length, code}; length is -1 when there is no code
pair<int, string> commonWord(const string& p, const string& q) {
    int n = p.size(), m = q.size(), w = m + 1, size = 0;
    const int big = 1000000000;
    vector<int> f((n + 1) * w, big);
    auto letterAt = [](char c) { return c >= 'a' && c <= 'z'; };
    for (int i = n; i >= 0; i--) {
        char a = i < n ? p[i] : 0;
        for (int j = m; j >= 0; j--) {
            char b = j < m ? q[j] : 0;
            int k = i * w + j;
            int best = (i == n && j == m) ? 0 : big;
            if (a == '*') {
                best = min(best, f[k + w]);
                if (b && b != '*') best = min(best, f[k + 1] + 1);
            }
            if (b == '*') {
                best = min(best, f[k + 1]);
                if (a && a != '*') best = min(best, f[k + w] + 1);
            }
            if (a && b && a != '*' && b != '*' && (a == b || a == '?' || b == '?')) best = min(best, f[k + w + 1] + 1);
            f[k] = best;
        }
    }
    if (f[0] >= big) return {-1, ""};
    string word;
    vector<int> here{0}, ahead;
    vector<char> seen(f.size(), 0);
    seen[0] = 1;
    for (int left = f[0]; left > 0; left--) {
        char letter = '{';
        ahead.clear();
        for (size_t t = 0; t < here.size(); t++) {
            int k = here[t], i = k / w, j = k % w;
            char a = i < n ? p[i] : 0, b = j < m ? q[j] : 0;
            if (a == '*' && f[k + w] == left && !seen[k + w]) seen[k + w] = 1, here.push_back(k + w);
            if (b == '*' && f[k + 1] == left && !seen[k + 1]) seen[k + 1] = 1, here.push_back(k + 1);
            if (!a || !b || (a == '*' && b == '*')) continue;
            if (letterAt(a) && letterAt(b) && a != b) continue;
            char x = letterAt(a) ? a : letterAt(b) ? b : 'a';
            int nxt = k + (a != '*') * w + (b != '*');
            if (f[nxt] != left - 1) continue;
            if (x < letter) letter = x, ahead.clear();
            if (x == letter) ahead.push_back(nxt);
        }
        word += letter;
        here.clear();
        for (int k : ahead)
            if (!seen[k]) seen[k] = 1, here.push_back(k);
        size = word.size();  // viz: letter
    }
    return {size, word};
}

int main() {
    string p, q;
    cin >> p >> q;
    auto [length, word] = commonWord(p, q);
    cout << length << '\n';
    if (length > 0) cout << word << '\n';
    return 0;
}
