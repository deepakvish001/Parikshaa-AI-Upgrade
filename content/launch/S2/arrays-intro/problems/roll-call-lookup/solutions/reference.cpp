#include <bits/stdc++.h>
using namespace std;

// Roll numbers start at 1, boxes start at 0, so roll r lives in box r - 1.
int markOf(const vector<int>& a, int r) {
    return a[r - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int q;
    cin >> q;
    string out;
    while (q--) {
        int r;
        cin >> r;
        int ans = markOf(a, r);
        out += to_string(ans) + '\n';  // viz: ask
    }
    cout << out;
    return 0;
}
