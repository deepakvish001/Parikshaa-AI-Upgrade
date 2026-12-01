#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    int prec[128] = {0};
    for (int i = 0; i < k; i++) {
        string c, a;
        int p;
        cin >> c >> p >> a;
        prec[(unsigned char)c[0]] = p;  // Mistake: the direction (L or R) is read and then ignored.
    }
    int t;
    cin >> t;
    while (t--) {
        string s, out;
        cin >> s;
        vector<char> ops;
        for (char c : s) {
            if (c >= 'a' && c <= 'z') out += c;
            else if (c == '(') ops.push_back(c);
            else if (c == ')') {
                while (ops.back() != '(') { out += ops.back(); ops.pop_back(); }
                ops.pop_back();
            } else {
                // Always pops on an equal level, as if every operator grouped left to right.
                while (!ops.empty() && ops.back() != '(' && prec[(unsigned char)ops.back()] >= prec[(unsigned char)c]) {
                    out += ops.back();
                    ops.pop_back();
                }
                ops.push_back(c);
            }
        }
        while (!ops.empty()) { out += ops.back(); ops.pop_back(); }
        cout << out << '\n';
    }
    return 0;
}
