#include <bits/stdc++.h>
using namespace std;

// heaps: mangoes in each heap. Return the most money for exactly k sales.
long long mostMoney(vector<int> heaps, long long k) {
    int n = heaps.size();
    sort(heaps.rbegin(), heaps.rend());
    heaps.push_back(0);
    double money = 0;
    for (int i = 0; i < n; i++) {
        long long count = i + 1, high = heaps[i], low = heaps[i + 1];
        long long block = count * (high - low);
        if (block <= k) {
            money += block * (high + low + 1) / 2;  // viz: full
            k -= block;
        } else {
            long long full = k / count, rest = k % count;
            money += count * full * (2 * high - full + 1) / 2 + rest * (high - full);  // viz: part
            break;
        }
    }
    return (long long)money;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> heaps(n);
    for (int& a : heaps) cin >> a;
    cout << mostMoney(heaps, k) << '\n';
    return 0;
}
