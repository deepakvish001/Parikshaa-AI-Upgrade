#include <bits/stdc++.h>
using namespace std;

long long mirrorPieces(const string& s) {
    char flip[128] = {0};
    const char *from = "ilovwxbdpq#", *to = "ilovwxdbqp#";
    for (int j = 0; from[j]; j++) flip[(int)from[j]] = to[j];
    string t = "#";
    for (char c : s) {
        t += c;
        t += '#';
    }
    int m = t.size();
    vector<int> d(m, -1);
    int left = 0, right = -1;
    long long total = 0;
    for (int i = 0; i < m; i++) {
        if (flip[(int)t[i]] == t[i]) {
            int k = i > right ? 0 : min(d[left + right - i], right - i);
            while (i - k - 1 >= 0 && i + k + 1 < m && flip[(int)t[i - k - 1]] == t[i + k + 1]) k++;
            d[i] = k;
            if (i + k > right) left = i - k, right = i + k;
        }
        total += (d[i] + 1) / 2;  // viz: centre
    }
    return total;
}

int main() {
    string s;
    cin >> s;
    cout << mirrorPieces(s) << '\n';
    return 0;
}
