#include <bits/stdc++.h>
using namespace std;

long long narrowestGap(const vector<int>& a) {
    vector<long long> b(a.begin(), a.end());
    sort(b.begin(), b.end());
    int n = b.size();
    if (n <= 4) return 0;
    long long best = b[n - 1] - b[0];
    for (int low = 0; low < 4; low += 3) {
        long long gap = b[n - 4 + low] - b[low];  // viz: try
        if (gap < best) best = gap;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << narrowestGap(a) << '\n';
    return 0;
}
