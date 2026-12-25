#include <bits/stdc++.h>
using namespace std;

long long wheelReadings(const string& s) {
    int n = s.size();
    string t = "#";
    for (char c : s + s) {
        t += c;
        t += '#';
    }
    int m = t.size();
    vector<int> d(m, 0);
    int left = 0, right = -1;
    for (int i = 0; i < m; i++) {
        int k = i > right ? 0 : min(d[left + right - i], right - i);
        while (i - k - 1 >= 0 && i + k + 1 < m && t[i - k - 1] == t[i + k + 1]) k++;
        d[i] = k;
        if (i + k > right) left = i - k, right = i + k;
    }
    long long total = 0;
    for (int i = n; i < 3 * n; i++) {
        int length = d[i];
        if (length > n) length = n - (d[i] - n) % 2;
        total += (length + 1) / 2;  // viz: centre
    }
    return total;
}

int main() {
    string s;
    cin >> s;
    cout << wheelReadings(s) << '\n';
    return 0;
}
