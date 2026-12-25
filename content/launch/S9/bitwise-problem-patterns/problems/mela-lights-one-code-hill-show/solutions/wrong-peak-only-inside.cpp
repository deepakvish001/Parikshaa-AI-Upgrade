#include <bits/stdc++.h>
using namespace std;

// a[i] is the brightness of bulb i. Return the smallest code x, or -1.
int hillCode(int n, const vector<int>& a) {
    vector<int> bit(n, 0), afterOne(n, 0), afterZero(n, 0);
    for (int i = 0; i + 1 < n; i++) {
        int differ = a[i] ^ a[i + 1];
        if (differ == 0) return -1;
        while (differ & (differ - 1)) differ &= differ - 1;
        bit[i] = differ;
    }
    for (int i = n - 2; i >= 0; i--) {
        bool set = a[i] & bit[i];
        afterOne[i] = afterOne[i + 1] | (set ? 0 : bit[i]);
        afterZero[i] = afterZero[i + 1] | (set ? bit[i] : 0);
    }
    int best = -1, one = 0, zero = 0;
    for (int peak = 0; peak < n; peak++) {
        int ones = one | afterOne[peak];
        if ((n < 3 || (peak > 0 && peak < n - 1)) && (ones & (zero | afterZero[peak])) == 0 && (best < 0 || ones < best)) {  // viz: peak
            best = ones;
        }
        if (peak < n - 1) {
            if (a[peak] & bit[peak]) one |= bit[peak];
            else zero |= bit[peak];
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
    for (int& v : a) cin >> v;
    cout << hillCode(n, a) << '\n';
    return 0;
}
