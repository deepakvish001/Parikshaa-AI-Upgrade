#include <bits/stdc++.h>
using namespace std;

int fewestStamps(const string& s, int w) {
    int n = s.size();
    string t = "#";
    for (char c : s) {
        t += c;
        t += '#';
    }
    int m = t.size();
    vector<int> d(m, 0), reach(n + 1, 0);
    int left = 0, right = -1;
    for (int i = 0; i < m; i++) {
        int k = i > right ? 0 : min(d[left + right - i], right - i);
        while (i - k - 1 >= 0 && i + k + 1 < m && t[i - k - 1] == t[i + k + 1]) k++;
        d[i] = k;
        if (i + k > right) left = i - k, right = i + k;
        int width = k;
        if (width > w) width = w - (k - w) % 2;
        int start = (i - width) / 2;
        reach[start] = max(reach[start], start + width);  // viz: centre
    }
    int stamps = 0, done = 0, far = 0;
    for (int x = 0; x < n; x++) {
        far = max(far, reach[x]);
        if (x == done) {
            done = far;
            stamps++;
        }
    }
    return stamps;
}

int main() {
    string s;
    int w;
    cin >> s >> w;
    cout << fewestStamps(s, w) << '\n';
    return 0;
}
