#include <bits/stdc++.h>
using namespace std;

// Return {length, start of the middle copy (1-based)}, or {0, 0}.
pair<int, int> bestMotif(const string& s) {
    int n = s.size();
    vector<int> z(n, 0);
    for (int i = 1, left = 0, right = 0; i < n; i++) {
        int k = 0;
        if (i < right) k = min(right - i, z[i - left]);
        while (i + k < n && s[k] == s[i + k]) k++;
        z[i] = k;
        if (i + k > right) { left = i; right = i + k; }
    }
    int low = n / 3 + 1, high = n / 3, widest = 0;
    for (int len = n / 3; len >= 1; len--) {
        while (low > len) widest = std::max(widest, z[--low]);
        while (high < n - 2 * len) widest = std::max(widest, z[++high]);
        bool ends = z[n - len] == len;  // viz: try
        if (ends && widest < len) return {0, 0};
        if (ends) {
            for (int start = len; start <= n - 2 * len; start++)
                if (z[start] >= len) return {len, start + 1};
        }
    }
    return {0, 0};
}
int main() {
    string s;
    cin >> s;
    auto [len, start] = bestMotif(s);
    cout << len << ' ' << start << '\n';
    return 0;
}
