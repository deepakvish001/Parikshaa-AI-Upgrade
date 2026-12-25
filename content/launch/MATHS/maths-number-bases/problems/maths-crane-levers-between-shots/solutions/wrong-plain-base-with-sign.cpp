#include <bits/stdc++.h>
using namespace std;

// x lists the shot positions in order. Return the total number of clicks.
long long totalClicks(int b, const vector<long long>& x) {
    vector<int> old(64, 0);
    long long total = 0;
    for (long long value : x) {
        value = llabs(value);
        for (int i = 0; i < 64; i++) {
            long long digit = ((value % b) + b) % b;
            value = (value - digit) / b;
            total += llabs(digit - old[i]);  // viz: lever
            old[i] = (int)digit;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int b, n;
    cin >> b >> n;
    vector<long long> x(n);
    for (auto& v : x) cin >> v;
    cout << totalClicks(b, x) << '\n';
    return 0;
}
