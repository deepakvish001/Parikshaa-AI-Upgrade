#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long cap;
    cin >> n >> cap;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    sort(w.begin(), w.end());
    // l is the lightest person still on the ghat, r the heaviest. The heaviest always gets a boat
    // now; the lightest joins if the 2 fit together.
    int l = 0, r = n - 1;
    long long boats = 0;
    while (l <= r) {
        if (l < r && w[l] + w[r] <= cap) {
            boats++;  // viz: pair
            l++;
            r--;
        } else {
            boats++;  // viz: alone
            r--;
        }
    }
    cout << boats << "\n";
    return 0;
}
