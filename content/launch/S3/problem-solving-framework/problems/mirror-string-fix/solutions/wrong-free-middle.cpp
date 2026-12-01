#include <bits/stdc++.h>
using namespace std;

// Bug: "the middle letter has no partner, so make it 'a' for a smaller string". But rewriting it
// is 1 more change that is not counted: sample 3 prints 0 and leael instead of 0 and level.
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
            changes++;
        }
    }
    if (n % 2 == 1) t[n / 2] = 'a';
    cout << changes << '\n' << t << '\n';
    return 0;
}
