#include <bits/stdc++.h>
using namespace std;

// Wrong: thinks a row of n seats has n / 2 odd seats. For odd n there are (n + 1) / 2,
// so the last seat is never picked (and with 1 seat nothing is printed).
vector<int> oddSeats(const vector<int>& a) {
    int n = a.size();
    vector<int> res(n / 2);
    for (int j = 0; j < n / 2; j++) {
        res[j] = a[2 * j];
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> res = oddSeats(a);
    for (int i = 0; i < (int)res.size(); i++) {
        if (i > 0) cout << ' ';
        cout << res[i];
    }
    cout << '\n';
    return 0;
}
