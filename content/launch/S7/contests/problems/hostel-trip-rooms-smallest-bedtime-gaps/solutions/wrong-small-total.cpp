#include <bits/stdc++.h>
using namespace std;

// a[i] is the sleeping time of the student at place i. Return the smallest total, or -1.
long long tripRooms(const vector<long long>& a) {
    int n = a.size();
    const long long far = LLONG_MAX / 4;
    vector<long long> best(n + 1, far);
    best[0] = 0;
    for (int i = 2; i <= n; i++) {
        long long x = a[i - 1], y = a[i - 2];
        best[i] = best[i - 2] + llabs(x - y);  // viz: pair
        if (i >= 3) {
            long long z = a[i - 3];
            best[i] = min(best[i], best[i - 3] + max({x, y, z}) - min({x, y, z}));  // viz: room
        }
    }
    return best[n] < far ? (int)best[n] : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    cout << tripRooms(a) << '\n';
    return 0;
}
