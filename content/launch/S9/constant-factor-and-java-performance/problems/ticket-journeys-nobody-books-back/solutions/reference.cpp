#include <bits/stdc++.h>
using namespace std;

// Return {lonely bookings, two-way pairs}.
pair<int, int> oneWayBookings(int n, const vector<int>& src, const vector<int>& dst) {
    vector<long long> booked(n);
    for (int i = 0; i < n; i++) booked[i] = ((long long)src[i] << 30) | dst[i];
    sort(booked.begin(), booked.end());
    vector<long long> both;
    int lonely = 0;
    for (int i = 0; i < n; i++) {
        long long a = src[i], b = dst[i];
        bool back = binary_search(booked.begin(), booked.end(), (b << 30) | a);  // viz: look
        if (back) both.push_back((std::min(a, b) << 30) | std::max(a, b));
        else lonely++;
    }
    sort(both.begin(), both.end());
    int pairs_found = unique(both.begin(), both.end()) - both.begin();
    return {lonely, pairs_found};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> src(n), dst(n);
    for (int i = 0; i < n; i++) cin >> src[i] >> dst[i];
    auto [lonely, both] = oneWayBookings(n, src, dst);
    cout << lonely << ' ' << both << '\n';
    return 0;
}
