#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int q;
    cin >> s >> q;
    int n = s.size();
    while (q--) {
        string p;
        cin >> p;
        int many = p.size(), answer = 0;
        for (int a = 0; a + many < n; a++) {
            int x = 0, y = 0;
            while (x < many && s[a + x] == p[x]) x++;
            if (!x) continue;
            while (y < many && s[a + many - y] == p[many - 1 - y]) y++;
            if (y && x + y >= many) answer++;
        }
        cout << answer << '\n';
    }
    return 0;
}
