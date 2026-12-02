#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long total = (long long)n * (n + 1) / 2;   // the number of stretches
    long long mx = *max_element(a.begin(), a.end());
    long long ans = 0;
    // Bit b is in the OR of a stretch unless the stretch lies inside a run of boards that all
    // miss bit b. A run of L such boards holds L(L + 1) / 2 stretches. Bits above the largest
    // pattern are 0 everywhere and add nothing.
    for (int b = 0; (mx >> b) > 0; b++) {
        long long val = 1LL << b;
        long long zero = 0;   // stretches with bit b off everywhere
        long long run = 0;    // length of the current run of boards without bit b
        for (long long x : a) {
            if ((x >> b) & 1) {
                zero += run * (run + 1) / 2;
                run = 0;
            } else {
                run++;
            }
        }
        zero += run * (run + 1) / 2;   // the run that reaches the last board
        long long lit = total - zero;
        long long part = lit * val;
        ans += part;   // viz: bit
    }
    cout << ans << '\n';
    return 0;
}
