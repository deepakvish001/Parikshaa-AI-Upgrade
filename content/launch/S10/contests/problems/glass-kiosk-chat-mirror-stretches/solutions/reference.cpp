#include <bits/stdc++.h>
using namespace std;

char flipped(char c) {
    if (c == 'b') return 'd';
    if (c == 'd') return 'b';
    if (c == 'p') return 'q';
    if (c == 'q') return 'p';
    if (c == 'i' || c == 'l' || c == 'o' || c == 'v' || c == 'w' || c == 'x') return c;
    return '#';
}

long long countMirror(const string& s) {
    int n = s.size();
    string flip(n, '#');
    for (int i = 0; i < n; i++) flip[i] = flipped(s[i]);
    long long total = 0;
    for (int even = 0; even < 2; even++) {
        vector<int> radius(n, 0);
        int left = 0, right = -1;
        for (int i = 0; i < n; i++) {
            if (!even && flip[i] != s[i]) continue;
            int k = 1 - even;
            if (i <= right) k = max(k, min(radius[left + right - i + even], right - i + 1));
            while (i + k < n && i - k - even >= 0 && flip[i + k] == s[i - k - even]) k++;
            radius[i] = k;
            total += k;  // viz: centre
            if (i + k - 1 > right) {
                left = i - k + 1 - even;
                right = i + k - 1;
            }
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    cout << countMirror(s) << '\n';
    return 0;
}
