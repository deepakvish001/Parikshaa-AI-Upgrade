#include <bits/stdc++.h>
using namespace std;

string solve(const vector<long long>& c) {
    // TODO: c[0..25] are the counts of the letters a..z. Return a palindrome that uses
    // exactly these letters, or "-1" if there is none.
    return "";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        vector<long long> c(26);
        for (auto& x : c) cin >> x;
        cout << solve(c) << "\n";
    }
    return 0;
}
