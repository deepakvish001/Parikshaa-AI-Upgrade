#include <bits/stdc++.h>
using namespace std;

vector<int> zArray(const string& s) {
    int n = s.size();
    vector<int> z(n, 0);
    for (int i = 1, left = 0, right = 0; i < n; i++) {
        int k = i < right ? min(right - i, z[i - left]) : 0;
        while (i + k < n && s[k] == s[i + k]) k++;
        z[i] = k;
        if (i + k > right) left = i, right = i + k;
    }
    return z;
}

// Return {number of windows carrying p, 1-based start of the first; 0 if none}.
pair<int, int> findHeadline(const string& p, const string& t) {
    int m = p.size(), n = t.size();
    vector<int> front = zArray(p + "#" + t);
    vector<int> back = zArray(string(p.rbegin(), p.rend()) + "#" + string(t.rbegin(), t.rend()));
    int total = 0, first = 0;
    for (int i = 0; i + m <= n; i++) {
        int a = front[m + 1 + i];
        bool good = a >= m;
        if (!good && a + 1 < m && t[i + a] == p[a + 1] && t[i + a + 1] == p[a]) {
            int b = back[m + 1 + n - i - m];
            good = b >= m - a - 2;
        }
        total += good;  // viz: window
        if (good && !first) first = i + 1;
    }
    return {total, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string p, t;
    cin >> p >> t;
    auto [total, first] = findHeadline(p, t);
    cout << total << ' ' << first << '\n';
    return 0;
}
