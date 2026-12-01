#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // A change can be 10^9 in size, so its square is up to 10^18: long long.
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    // The largest square is at one of the 2 ends. Fill res from the back with the larger end square.
    vector<long long> res(n);
    int l = 0, r = n - 1;
    for (int k = n - 1; k >= 0; k--) {
        if (llabs(a[l]) > llabs(a[r])) {
            res[k] = a[l] * a[l];  // viz: take-left
            l++;
        } else {
            res[k] = a[r] * a[r];  // viz: take-right
            r--;
        }
    }
    string out;
    for (int k = 0; k < n; k++) {
        if (k) out += ' ';
        out += to_string(res[k]);
    }
    out += '\n';
    cout << out;
    return 0;
}
