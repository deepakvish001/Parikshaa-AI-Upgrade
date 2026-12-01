#include <bits/stdc++.h>
using namespace std;

bool reaches(long long a, long long b, long long t, long long T) {
    long long bt = b * t;
    if (bt >= T) return true;
    long long need = T - bt;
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
        // Mistake: it starts the clock at second 1, so for a post at T = 0 (the train is already
        // there at t = 0) it answers 1.
        long long lo = 1, hi = std::max(1LL, std::min(T, 1000000000LL)), ans = hi;
        while (lo <= hi) {
            long long mid = lo + (hi - lo) / 2;
            if (reaches(a, b, mid, T)) { ans = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
