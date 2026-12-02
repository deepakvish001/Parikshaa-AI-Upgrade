#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long LIMIT = 1000000000000000000LL;  // 10^18
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    long long cur = 1;  // the lcm of the periods read so far, always <= 10^18
    bool big = false;
    for (int i = 0; i < n; i++) {
        long long x = a[i];
        long long g = std::gcd(cur, x);
        long long step = x / g;  // viz: step
        // lcm(cur, x) = cur * step. Divide first, never multiply first: cur * x can pass 2^63.
        if (cur > LIMIT / step) {
            big = true;
            break;  // the lcm never shrinks, so the answer is BIG
        }
        cur = cur * step;  // viz: grow
    }
    if (big) cout << "BIG\n";
    else cout << cur << "\n";
    return 0;
}
