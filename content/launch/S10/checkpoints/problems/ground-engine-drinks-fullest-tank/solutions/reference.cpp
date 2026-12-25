#include <bits/stdc++.h>
using namespace std;

// Return {tank number from 1, litres left in it} for the k-th litre.
pair<int, long long> kthLitre(const vector<long long>& a, long long k) {
    auto above = [&](long long h) {
        long long total = 0;
        for (long long x : a) total += max(0LL, x - h);
        return total;
    };
    long long low = 1, high = *max_element(a.begin(), a.end());
    while (low < high) {
        long long mid = (low + high) / 2;
        if (above(mid) < k) high = mid;  // viz: probe
        else low = mid + 1;
    }
    long long rest = k - above(low);
    for (size_t i = 0; i < a.size(); i++) {
        if (a[i] >= low && --rest == 0) return {(int)i + 1, low - 1};  // viz: take
    }
    return {0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    auto [tank, left] = kthLitre(a, k);
    cout << tank << ' ' << left << '\n';
    return 0;
}
