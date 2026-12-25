#include <bits/stdc++.h>
using namespace std;

// Hot water for w minutes, none for r minutes, repeating from minute 0. Return when the bath ends, or -1.
long long finishMinute(long long w, long long r, long long t, long long d) {
    if (d > w) return -1;
    long long passed = t % (w + r);  // viz: place
    if (passed + d <= w) return t + d;
    return t - passed + w + r + d;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long w, r, t, d;
        cin >> w >> r >> t >> d;
        cout << finishMinute(w, r, t, d) << '\n';
    }
    return 0;
}
