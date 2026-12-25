#include <bits/stdc++.h>
using namespace std;

int longestRepeat(const string& s, int g) {
    int n = s.size();
    vector<int> prev(n + 1, 0), cur(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            if (j - i >= g && s[j - 1] == s[i - 1]) cur[j] = prev[j - 1] + 1;
            else cur[j] = max(prev[j], cur[j - 1]);
        }
        prev = cur;  // viz: row
    }
    return prev[n];
}

int main() {
    string s;
    int g;
    cin >> s >> g;
    cout << longestRepeat(s, g) << '\n';
    return 0;
}
