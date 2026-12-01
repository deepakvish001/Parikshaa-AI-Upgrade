#include <bits/stdc++.h>
using namespace std;

int precOf(char c) {
    if (c == '+' || c == '-') return 1;
    if (c == '*' || c == '/') return 2;
    if (c == '^') return 3;
    return 4;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        string s;
        cin >> s;
        int n = s.size();
        vector<int> L(n, -1), R(n, -1), stk;
        vector<char> wrap(n, 0);
        for (int i = 0; i < n; i++) {
            if (precOf(s[i]) < 4) {
                int b = stk.back(); stk.pop_back();
                int a = stk.back(); stk.pop_back();
                L[i] = a; R[i] = b;
                // Mistake: brackets only for a weaker child; equal levels are never bracketed,
                // so a-(b-c) is printed as a-b-c, which reads as (a-b)-c.
                wrap[a] = precOf(s[a]) < precOf(s[i]);
                wrap[b] = precOf(s[b]) < precOf(s[i]);
            }
            stk.push_back(i);
        }
        string out;
        vector<int> todo = {stk[0]};
        while (!todo.empty()) {
            int x = todo.back(); todo.pop_back();
            if (x == -1) out += ')';
            else if (x < -1) out += s[-2 - x];
            else {
                if (wrap[x]) { out += '('; todo.push_back(-1); }
                if (L[x] == -1) out += s[x];
                else { todo.push_back(R[x]); todo.push_back(-2 - x); todo.push_back(L[x]); }
            }
        }
        cout << out << '\n';
    }
    return 0;
}
