#include <bits/stdc++.h>
using namespace std;

const int MAXV = 1000;
int cnt[MAXV + 1];  // one count array for every round: global, starts at 0

// Return true if all values of this round are different, else false.
// Leave every box of cnt at 0 again before you return.
bool allDistinct(const vector<int>& a) {
    // TODO: your code here
    return false;
}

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
        for (int i = 0; i < n; i++) cin >> a[i];
        out += allDistinct(a) ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
