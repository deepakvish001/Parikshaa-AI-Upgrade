#include <bits/stdc++.h>
using namespace std;

struct RepeatedMissing {
    int repeated;
    int missing;
};

RepeatedMissing repeatedAndMissing(const vector<int>& a) {
    int n = a.size();
    // Values are 1..n, so we need n + 1 boxes: box n must exist. Box 0 stays unused.
    vector<int> cnt(n + 1, 0);
    for (int i = 0; i < n; i++) {
        int x = a[i];
        cnt[x]++;  // viz: add
    }
    // The box with 2 is the repeated roll number, the box with 0 is the missing one.
    int repeated = 0, missing = 0;
    for (int v = 1; v <= n; v++) {
        if (cnt[v] == 2) {
            repeated = v;  // viz: twice
        } else if (cnt[v] == 0) {
            missing = v;  // viz: zero
        }
    }
    return {repeated, missing};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    RepeatedMissing r = repeatedAndMissing(a);
    cout << r.repeated << ' ' << r.missing << '\n';
    return 0;
}
