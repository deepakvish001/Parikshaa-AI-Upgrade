#include <bits/stdc++.h>
using namespace std;

// Mistake: fills the answer from the front, taking the SMALLER of the 2 end squares each time.
// But the smallest square is near 0, in the middle of the list, not at an end, so the front of
// the answer gets a wrong value whenever the list has both signs.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    vector<long long> res(n);
    int l = 0, r = n - 1;
    for (int k = 0; k < n; k++) {
        if (llabs(a[l]) < llabs(a[r])) {
            res[k] = a[l] * a[l];
            l++;
        } else {
            res[k] = a[r] * a[r];
            r--;
        }
    }
    for (int k = 0; k < n; k++) cout << res[k] << (k + 1 < n ? ' ' : '\n');
    return 0;
}
