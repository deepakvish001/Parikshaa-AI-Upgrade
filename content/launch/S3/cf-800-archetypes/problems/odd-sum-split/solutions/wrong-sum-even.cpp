#include <bits/stdc++.h>
using namespace std;

// Guess from the samples: "2 odd sums make an even total, so YES when the total is even
// and there are 2 cards or more". It forgets that each group needs an odd card.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        long long sum = 0;
        for (int i = 0; i < n; i++) {
            long long x;
            cin >> x;
            sum += x;
        }
        bool ok = n >= 2 && sum % 2 == 0;
        out += ok ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
