#include <bits/stdc++.h>
using namespace std;

string keptBulbs(const string& s) {
    int n = s.size();
    vector<int> firstAt(26, -1), lastAt(26, -1);
    for (int i = 0; i < n; i++) {
        int c = s[i] - 'a';
        if (firstAt[c] < 0) firstAt[c] = i;
        lastAt[c] = i;
    }
    string kept;
    for (int i = 0; i < n; i++) {
        int c = s[i] - 'a';
        if (firstAt[c] == i || lastAt[c] == i) kept += s[i];  // viz: check
    }
    return kept;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    cout << keptBulbs(s) << '\n';
    return 0;
}
