#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    int n = s.size();
    for (int len = n / 3; len >= 1; len--) {
        int k = 0;
        while (k < len && s[k] == s[n - len + k]) k++;
        if (k < len) continue;
        for (int start = len; start <= n - 2 * len; start++) {
            int m = 0;
            while (m < len && s[m] == s[start + m]) m++;
            if (m == len) { cout << len << ' ' << start + 1 << '\n'; return 0; }
        }
    }
    cout << "0 0\n";
}
