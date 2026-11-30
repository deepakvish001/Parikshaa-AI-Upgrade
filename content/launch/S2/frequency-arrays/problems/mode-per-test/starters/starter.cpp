#include <bits/stdc++.h>
using namespace std;

const int MAXV = 100000;
int cnt[MAXV + 1];  // a global: made once, starts full of zeros

// Return the code that appears most often in a (the smaller code on a tie).
// Use cnt, and before you return, set back to 0 only the boxes this day used.
int modeOf(const vector<int>& a) {
    // TODO: your code here
    return 0;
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
        out += to_string(modeOf(a));
        out += '\n';
    }
    cout << out;
    return 0;
}
