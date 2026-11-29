#include <bits/stdc++.h>
using namespace std;

// Wrong: walks from the front and stops at the first match, so it finds the FIRST time, not the last.
int lastPosition(const vector<int>& a, int x) {
    for (int i = 0; i < (int)a.size(); i++) {
        if (a[i] == x) return i + 1;
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int k = 0; k < q; k++) {
        int x;
        cin >> x;
        cout << lastPosition(a, x) << '\n';
    }
    return 0;
}
