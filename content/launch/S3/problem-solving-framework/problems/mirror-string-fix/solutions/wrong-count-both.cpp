#include <bits/stdc++.h>
using namespace std;

// Bug: counts both ends of a differing pair as changes. Only 1 of the 2 letters is rewritten,
// so the count is twice too big: sample 1 prints 2 instead of 1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string t;
    cin >> n >> t;
    int changes = 0;
    for (int i = 0; i < n / 2; i++) {
        int j = n - 1 - i;
        if (t[i] != t[j]) {
            t[i] = t[j] = min(t[i], t[j]);
            changes += 2;
        }
    }
    cout << changes << '\n' << t << '\n';
    return 0;
}
