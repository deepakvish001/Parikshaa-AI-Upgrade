#include <bits/stdc++.h>
using namespace std;

// Return how many stretches of a have average exactly p/q.
long long countStretches(long long p, long long q, const vector<int>& a) {
    map<double, long long> seen;
    seen[0] = 1;
    double key = 0;
    long long found = 0;
    for (int x : a) {
        key += x - (double)p / q;
        found += seen[key];  // viz: day
        seen[key]++;
    }
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long p, q;
    cin >> n >> p >> q;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << countStretches(p, q, a) << '\n';
    return 0;
}
