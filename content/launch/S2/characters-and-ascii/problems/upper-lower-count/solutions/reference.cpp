#include <bits/stdc++.h>
using namespace std;

// 0 = capital letter, 1 = small letter, 2 = digit, 3 = anything else (spaces too).
int groupOf(char c) {
    if (c >= 'A' && c <= 'Z') return 0;
    if (c >= 'a' && c <= 'z') return 1;
    if (c >= '0' && c <= '9') return 2;
    return 3;
}

vector<int> countGroups(const string& s) {
    vector<int> cnt(4, 0);
    for (char c : s) {
        int g = groupOf(c);
        cnt[g]++;  // viz: count
    }
    return cnt;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    getline(cin, s);
    if (!s.empty() && s.back() == '\r') s.pop_back();
    vector<int> cnt = countGroups(s);
    cout << cnt[0] << ' ' << cnt[1] << ' ' << cnt[2] << ' ' << cnt[3] << '\n';
    return 0;
}
