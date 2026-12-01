#include <bits/stdc++.h>
using namespace std;

// Pair i with its mirror j = n - 1 - i. A differing pair costs exactly 1 change; writing the
// smaller letter on both sides gives the smallest palindrome. Equal pairs and the middle stay.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string t;
    cin >> n >> t;
    int changes = 0;
    for (int i = 0; i < n / 2; i++) {
        int j = n - 1 - i;
        bool same = t[i] == t[j];                                              // viz: pair
        if (!same) {
            t[i] = t[j] = min(t[i], t[j]);
            changes++;                                                         // viz: fix
        }
    }
    cout << changes << '\n' << t << '\n';
    return 0;
}
