#include <bits/stdc++.h>
using namespace std;

// Return the fewest seconds to scan B books.
long long fastestCheckout(const vector<long long>& t, long long B, long long c, long long r) {
    auto enough = [&](long long T) {
        long long books = 0;
        for (long long x : t) {
            long long block = c * x + r;
            long long full = T / block;
            books += full * c + std::min(c, (T - full * block) / x);
            if (books >= B) return true;
        }
        return false;
    };
    long long quick = *min_element(t.begin(), t.end());
    int low = 0, high = B * quick + (B - 1) / c * r;
    while (high - low > 1) {
        long long mid = ((long long)low + high) / 2;
        if (enough(mid)) high = mid;  // viz: yes
        else low = mid;  // viz: no
    }
    return high;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    long long B, c, r;
    cin >> m >> B >> c >> r;
    vector<long long> t(m);
    for (auto& x : t) cin >> x;
    cout << fastestCheckout(t, B, c, r) << '\n';
    return 0;
}
