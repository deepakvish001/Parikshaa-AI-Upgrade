#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    const long long OFF = 1000000000LL, W = 2000000001LL;   // dx + OFF and dy + OFF lie in 0..2 * 10^9
    unordered_map<long long, int> cnt;   // packed direction -> stalls on that ray so far
    cnt.reserve(2 * n + 1);
    int best = 0;
    for (int i = 0; i < n; i++) {
        long long x, y;
        cin >> x >> y;
        long long g = std::gcd(llabs(x), llabs(y));   // never 0 because (x, y) is not the tower
        long long dx = x / g, dy = y / g;   // the smallest step along the ray; the signs stay as they are
        long long key = (dx + OFF) * W + (dy + OFF);   // below 4.1 * 10^18, fits in long long
        int now = ++cnt[key];
        best = max(best, now);   // viz: stall
    }
    cout << best << "\n";
    return 0;
}
