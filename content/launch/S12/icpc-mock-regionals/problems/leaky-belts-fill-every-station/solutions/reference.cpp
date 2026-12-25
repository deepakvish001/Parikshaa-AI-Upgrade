#include <bits/stdc++.h>
using namespace std;

long long bestStock(const vector<long long>& a, const vector<long long>& w) {
    int n = a.size();
    auto possible = [&](long long T) {
        long long carry = 0;
        for (int i = 0; i + 1 < n; i++) {
            long long have = a[i] + carry - T;
            if (have >= 0) carry = have > w[i] ? have - w[i] : 0;
            else carry = have - w[i];
        }
        return a[n - 1] + carry >= T;
    };
    long long low = 0, high = *max_element(a.begin(), a.end());
    while (low < high) {
        long long mid = (low + high + 1) / 2;  // viz: try
        if (possible(mid)) low = mid;
        else high = mid - 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n), w(n - 1);
    for (auto& x : a) cin >> x;
    for (auto& x : w) cin >> x;
    cout << bestStock(a, w) << '\n';
    return 0;
}
