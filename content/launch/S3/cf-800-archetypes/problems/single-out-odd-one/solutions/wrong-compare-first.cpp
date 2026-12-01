#include <bits/stdc++.h>
using namespace std;

// WRONG: trusts a[0] to be a normal ladoo and prints the first position that differs from it.
// When the odd ladoo is the first 1, every other ladoo differs from it and it prints 2.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (auto &x : a) cin >> x;
        for (int i = 1; i < n; i++) {
            if (a[i] != a[0]) {
                out += to_string(i + 1) + "\n";
                break;
            }
        }
    }
    cout << out;
    return 0;
}
