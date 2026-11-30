#include <bits/stdc++.h>
using namespace std;

const int MAXV = 1000;

int leastCommon(const vector<int>& a) {
    vector<int> cnt(MAXV + 1, 0);
    for (int x : a) cnt[x]++;
    // Start bestCount above any real count. Skip boxes with 0: those stamps nobody has.
    // Walking up with strict < keeps the smaller number on a tie.
    int best = 0;
    int bestCount = (int)a.size() + 1;
    for (int v = 1; v <= MAXV; v++) {
        if (cnt[v] > 0) {
            int c = cnt[v];  // viz: look
            if (c < bestCount) {
                best = v;
                bestCount = c;  // viz: better
            }
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << leastCommon(a) << '\n';
    return 0;
}
