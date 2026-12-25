#include <bits/stdc++.h>
using namespace std;

int fewestDeletes(const string& s, int k) {
    int openBlocks = 0, removed = 0;
    for (int i = 0; i < (int)s.size(); i++) {
        char c = s[i];  // viz: look
        if (c == '(') {
            if (openBlocks < k) openBlocks++;
            else removed++;
        } else if (c == ')') {
            if (openBlocks > 0) openBlocks--;
            else removed++;
        }
    }
    return removed + openBlocks;
}

int main() {
    int n, k;
    string s;
    cin >> n >> k >> s;
    cout << fewestDeletes(s, k) << '\n';
    return 0;
}
