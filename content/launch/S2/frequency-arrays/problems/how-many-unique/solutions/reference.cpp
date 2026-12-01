#include <bits/stdc++.h>
using namespace std;

struct UniqueCounts {
    int distinct;
    int once;
};

// The count array needs one box per value from 0 to the largest value: top + 1 boxes.
UniqueCounts uniqueCounts(const vector<int>& a) {
    int top = 0;
    for (int x : a)
        if (x > top) top = x;
    vector<int> cnt(top + 1, 0);
    for (int x : a) cnt[x]++;
    // Walk every box from 0 to top, the last box too.
    int distinct = 0, once = 0;
    for (int v = 0; v <= top; v++) {
        if (cnt[v] > 0) {
            distinct++;  // viz: seen
        }
        if (cnt[v] == 1) {
            once++;  // viz: once
        }
    }
    return {distinct, once};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    UniqueCounts r = uniqueCounts(a);
    cout << r.distinct << ' ' << r.once << '\n';
    return 0;
}
