#include <bits/stdc++.h>
using namespace std;

// s[i] is 'H' or 'E': the language of the caller at place i.
int fewestSwitches(const string& s) {
    int n = s.size();
    int blocks = 1;
    bool lone = false, inner = false;
    for (int i = 0; i < n; i++) {
        bool first = i == 0 || s[i - 1] != s[i];  // viz: seat
        bool last = i == n - 1 || s[i + 1] != s[i];
        if (i > 0 && first) blocks++;
        if (first && last) {
            lone = true;
            if (i > 0 && i < n - 1) inner = true;
        }
    }
    if (inner && blocks >= 4) return blocks - 3;
    if (inner && blocks >= 3) return blocks - 2;
    return blocks - 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    cout << fewestSwitches(s) << '\n';
    return 0;
}
