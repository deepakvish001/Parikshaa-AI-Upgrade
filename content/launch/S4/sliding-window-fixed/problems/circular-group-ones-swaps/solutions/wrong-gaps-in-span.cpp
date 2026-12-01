#include <bits/stdc++.h>
using namespace std;

// Bug: counts the empty chairs between the first and the last cousin (in a straight line) and prints that,
// as if every gap needed its own swap. It never picks a block, so it ignores the wrap and overcounts.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    int first = -1, last = -1;
    for (int i = 0; i < n; i++) {
        if (s[i] == '1') {
            if (first < 0) first = i;
            last = i;
        }
    }
    int gaps = 0;
    if (first >= 0)
        for (int i = first; i <= last; i++)
            if (s[i] == '0') gaps++;
    cout << gaps << '\n';
    return 0;
}
