#include <bits/stdc++.h>
using namespace std;

long long bestEarning(const vector<int>& river, const vector<int>& station, int f) {
    long long atRiver = river[0], atStation = station[0];
    for (size_t i = 1; i < river.size(); i++) {
        long long a = river[i] + max(atRiver, atStation - f);
        long long b = station[i] + max(atStation, atRiver - f);
        atRiver = a;
        atStation = b;  // viz: day
    }
    return max(atRiver, atStation);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, f;
    cin >> n >> f;
    vector<int> river(n), station(n);
    for (int& x : river) cin >> x;
    for (int& x : station) cin >> x;
    cout << bestEarning(river, station, f) << '\n';
    return 0;
}
