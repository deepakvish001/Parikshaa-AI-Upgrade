#include <bits/stdc++.h>
using namespace std;

const long long LIMIT = 1000000000LL;  // f(10^9) > 10^18 >= T, so the answer is never above 10^9

// Does a * t * t + b * t reach T? a * t * t can be 10^27, so it is never computed when it could overflow.
bool reaches(long long a, long long b, long long t, long long T) {
    long long bt = b * t;                 // at most 10^9 * 10^9 = 10^18: fits
    if (bt >= T) return true;
    long long need = T - bt;              // 1 .. 10^18
    // a * (t * t) >= need  <=>  t * t >= ceil(need / a); t * t is at most 10^18: fits
    return t * t >= (need + a - 1) / a;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, b;
    int q;
    cin >> a >> b >> q;
    string out;
    for (int k = 0; k < q; k++) {
        long long T;
        cin >> T;
        // Find the first t with f(t) >= T.
        // Invariant: every t < lo falls short of T, every t >= hi reaches T.
        long long lo = 0, hi = std::min(T, LIMIT);
        while (lo < hi) {
            long long mid = lo + (hi - lo) / 2;
            if (reaches(a, b, mid, T)) hi = mid;  // viz: probe
            else lo = mid + 1;
        }
        out += to_string(lo);  // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
