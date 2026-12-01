#include <bits/stdc++.h>
using namespace std;

// Mistake: takes x[n / 2] as the median. For an even n that is the upper middle house: the
// total is still the smallest, but the statement asks for the smallest meeting point.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n);
    for (auto& v : x) cin >> v;
    sort(x.begin(), x.end());
    long long p = x[n / 2];
    long long total = 0;
    for (long long v : x) total += llabs(v - p);
    cout << total << " " << p << "\n";
    return 0;
}
