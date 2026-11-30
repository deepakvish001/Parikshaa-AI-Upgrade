#include <bits/stdc++.h>
using namespace std;

const int MAXV = 100000;
int cnt[MAXV + 1];  // a global: made once, starts full of zeros

int modeOf(const vector<int>& a) {
    for (int x : a) cnt[x]++;
    // Walk this day's codes, not all 100001 boxes. Strict > keeps the smaller code on a tie.
    int best = a[0];
    int bestCount = cnt[a[0]];
    for (int i = 0; i < (int)a.size(); i++) {
        int x = a[i];
        if (cnt[x] > bestCount || (cnt[x] == bestCount && x < best)) {
            best = x;
            bestCount = cnt[x];  // viz: better
        }
    }
    // Clear only the boxes this day used, so the next day starts from zeros.
    for (int x : a) {
        cnt[x] = 0;  // viz: reset
    }
    return best;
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
