#include <bits/stdc++.h>
using namespace std;

int countMirrored(const string& s) {
    int n = s.size();
    vector<char> pal(n, 0);
    int total = 0;
    for (int j = 0; j < n; j++) {
        for (int i = 0; i < j; i++) {
            pal[i] = s[i] == s[j] && (j - i == 2 || (j - i > 2 && pal[i + 1]));  // viz: cell
            total += pal[i];
        }
        pal[j] = 1;
    }
    return total;
}

int main() {
    string s;
    cin >> s;
    cout << countMirrored(s) << '\n';
    return 0;
}
