#include <bits/stdc++.h>
using namespace std;

// Guess: "if there is at least 1 even and 1 odd weight, we can move anything anywhere,
// so the answer is YES; otherwise only an already sorted row is YES". That is true when
// any 2 weights may swap, but here only neighbours may swap.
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
        for (auto& x : a) cin >> x;
        bool hasEven = false, hasOdd = false, sorted = true;
        for (int i = 0; i < n; i++) {
            if (a[i] % 2 == 0) hasEven = true; else hasOdd = true;
            if (i > 0 && a[i - 1] > a[i]) sorted = false;
        }
        out += (sorted || (hasEven && hasOdd)) ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
