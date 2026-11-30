#include <bits/stdc++.h>
using namespace std;

// Wrong: subtracts the day before (a[i] - a[i - 1]) instead of day 1. That is the change
// from yesterday, not the gap from the first day, so it is right only on day 1 and day 2.
vector<int> gapFromFirst(const vector<int>& a) {
    int n = a.size();
    vector<int> b(n);
    b[0] = 0;
    for (int i = 1; i < n; i++) {
        b[i] = a[i] - a[i - 1];
    }
    return b;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> b = gapFromFirst(a);
    for (int i = 0; i < n; i++) {
        if (i > 0) cout << ' ';
        cout << b[i];
    }
    cout << '\n';
    return 0;
}
