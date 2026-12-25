#include <bits/stdc++.h>
using namespace std;

long long bestPay(const vector<long long>& light, const vector<long long>& heavy) {
    long long three = 0, two = 0, one = 0;
    for (size_t i = 0; i < light.size(); i++) {
        long long now = max(one + light[i], three + heavy[i]);
        three = two; two = one; one = now;  // viz: day
    }
    return one;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> light(n), heavy(n);
    for (auto& x : light) cin >> x;
    for (auto& x : heavy) cin >> x;
    cout << bestPay(light, heavy) << '\n';
    return 0;
}
