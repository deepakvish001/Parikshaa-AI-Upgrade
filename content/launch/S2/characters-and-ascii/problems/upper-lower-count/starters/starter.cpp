#include <bits/stdc++.h>
using namespace std;

// Return 0 for a capital letter, 1 for a small letter, 2 for a digit, 3 for anything else.
int groupOf(char c) {
    // TODO: your code here
    return 3;
}

// Return 4 counts: capitals, small letters, digits, others.
vector<int> countGroups(const string& s) {
    vector<int> cnt(4, 0);
    // TODO: your code here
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
