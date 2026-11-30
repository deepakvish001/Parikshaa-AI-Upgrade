#include <bits/stdc++.h>
using namespace std;

// Wrong: to avoid the "no one yet" case, it pretends a friend of height 0 sits before
// seat 0 (lastHeight starts at 0). The first friend must then be within d of 0, which
// no real height is, so almost every answer becomes 0.
long long countSeatings(const vector<int>& h, int d, vector<bool>& used, int lastHeight, int placed) {
    int n = h.size();
    if (placed == n) return 1;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        if (used[i]) continue;
        if (abs(h[i] - lastHeight) > d) continue;
        used[i] = true;
        total += countSeatings(h, d, used, h[i], placed + 1);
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
    cout << countSeatings(h, d, used, 0, 0) << '\n';
    return 0;
}
