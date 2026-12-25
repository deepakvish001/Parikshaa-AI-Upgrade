#include <bits/stdc++.h>
using namespace std;

// Return {charging stops, rides done, charge left}.
array<int, 3> runShift(int B, int R, const vector<int>& d) {
    int charge = B, stops = 0, done = 0;
    for (int x : d) {
        if (x > B - R) continue;  // viz: skip
        if (charge - x < R) {
            stops++, charge = B;  // viz: fill
        }
        charge -= x, done++;  // viz: ride
    }
    return {stops, done, charge};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, B, R;
    cin >> n >> B >> R;
    vector<int> d(n);
    for (int& x : d) cin >> x;
    auto a = runShift(B, R, d);
    cout << a[0] << ' ' << a[1] << ' ' << a[2] << '\n';
    return 0;
}
