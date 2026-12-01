#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long m, r;
    cin >> n >> k >> m >> r;
    vector<long long> p(n);
    for (auto &x : p) cin >> x;
    long long s = 0;   // the total of the days in the window (index i - k + 1 .. i), up to 2 * 10^14 in size
    int count = 0;     // windows whose total leaves remainder r
    for (int i = 0; i < n; i++) {
        s += p[i];               // day i joins
        if (i >= k) s -= p[i - k];   // day i - k leaves
        if (i >= k - 1) {        // the first full window ends at index k - 1
            long long rem = ((s % m) + m) % m;   // C++ % keeps the sign of s, so shift it into 0..m-1
            int hit = rem == r ? 1 : 0;
            count += hit;   // viz: window
        }
    }
    cout << count << '\n';
    return 0;
}
