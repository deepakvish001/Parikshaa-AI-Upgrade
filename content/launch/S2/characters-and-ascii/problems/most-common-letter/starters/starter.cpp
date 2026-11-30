#include <bits/stdc++.h>
using namespace std;

// Return 26 counts: box i counts the letter 'a' + i, small or capital. Skip everything that is not a letter.
vector<int> letterCounts(const string& s) {
    vector<int> cnt(26, 0);
    // TODO: your code here
    return cnt;
}

// Return the box with the biggest count (the earlier box on a tie), or -1 if every box is 0.
int bestIndex(const vector<int>& cnt) {
    // TODO: your code here
    return -1;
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
