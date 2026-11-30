#include <bits/stdc++.h>
using namespace std;

// Seats 0..placed-1 are filled, friend `last` sits in seat placed-1 (-1: no one yet),
// used[i] tells who is seated. Returns how many ways there are to fill the other seats
// so that every two neighbours differ in height by at most d.
long long countSeatings(const vector<int>& h, int d, vector<bool>& used, int last, int placed) {
    int n = h.size();
    if (placed == n) {
        return 1;  // viz: full
    }
    long long total = 0;
    for (int i = 0; i < n; i++) {
        if (used[i]) continue;
        if (last != -1 && abs(h[i] - h[last]) > d) {
            continue;  // viz: cut
        }
        used[i] = true;
        total += countSeatings(h, d, used, i, placed + 1);
        used[i] = false;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    vector<bool> used(n, false);
    cout << countSeatings(h, d, used, -1, 0) << '\n';
    return 0;
}
