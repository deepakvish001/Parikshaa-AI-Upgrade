#include <bits/stdc++.h>
using namespace std;

// Return the smallest finishing minute modulo 1000000007.
long long lastMinute(const vector<int>& a, const vector<int>& b) {
    vector<pair<long long, long long>> people;
    for (size_t i = 0; i < a.size(); i++) people.push_back({a[i], b[i]});
    sort(people.begin(), people.end(), [](const pair<long long, long long>& x, const pair<long long, long long>& y) {
        return (int)((unsigned)x.first * (unsigned)y.second) < (int)((unsigned)y.first * (unsigned)x.second);
    });
    long long now = 0;
    for (auto [fixed, rate] : people) now = (now * (rate + 1) + fixed) % 1000000007;  // viz: dress
    return now;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    cout << lastMinute(a, b) << '\n';
    return 0;
}
