#include <bits/stdc++.h>
using namespace std;

vector<int> zValues(const string& w) {
    int len = w.size();
    vector<int> z(len, 0);
    int left = 0, right = 0;
    for (int i = 1; i < len; i++) {
        int k = 0;
        if (i < right) k = min(right - i, z[i - left]);
        while (i + k < len && w[k] == w[i + k]) k++;
        z[i] = k;
        if (i + k > right) left = i, right = i + k;
    }
    return z;
}

// Return the number of starts where the piece equals p after at most one neighbour swap.
int countPlaces(const string& s, const string& p) {
    int n = s.size(), m = p.size();
    string rs(s.rbegin(), s.rend()), rp(p.rbegin(), p.rend());
    vector<int> front = zValues(p + "#" + s);
    vector<int> back = zValues(rp + "#" + rs);
    int total = 0;
    for (int i = 0; i + m <= n; i++) {
        int a = front[m + 1 + i];
        int b = back[m + 1 + n - m - i];
        bool good = a == m;
        if (!good && a + 1 < m && b >= m - a - 2) good = s[i + a] == p[a + 1] && s[i + a + 1] == p[a];
        total += good;  // viz: start
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, p;
    cin >> s >> p;
    cout << countPlaces(s, p) << '\n';
    return 0;
}
