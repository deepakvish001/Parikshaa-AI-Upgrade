#include <bits/stdc++.h>
using namespace std;

// a has the students of the n wings. Return {rooms, empty beds}.
pair<long long, long long> roomsNeeded(int n, long long k, const vector<long long>& a) {
    long long rooms = 0;
    long long students = 0;
    for (int i = 0; i < n; i++) {
        rooms += (a[i] + k - 1) / k;  // viz: wing
        students += a[i];
    }
    return {rooms, rooms * k - students};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    auto [rooms, empty] = roomsNeeded(n, k, a);
    cout << rooms << ' ' << empty << '\n';
    return 0;
}
