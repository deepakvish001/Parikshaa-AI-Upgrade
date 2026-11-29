#include <bits/stdc++.h>
using namespace std;

const int MAXV = 100000;
int cnt[MAXV + 1];

// Wrong: never clears the count array. The counts of earlier days stay in the boxes,
// so a code sold on an earlier day looks more popular today than it is.
int modeOf(const vector<int>& a) {
    for (int x : a) cnt[x]++;
    int best = a[0];
    int bestCount = cnt[a[0]];
    for (int x : a) {
        if (cnt[x] > bestCount || (cnt[x] == bestCount && x < best)) {
            best = x;
            bestCount = cnt[x];
        }
    }
    return best;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        cout << modeOf(a) << '\n';
    }
    return 0;
}
