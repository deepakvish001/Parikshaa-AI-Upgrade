#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> qs(q);
    int N = 2;
    for (auto &n : qs) {
        cin >> n;
        N = std::max(N, n);
    }
    // Sieve of Eratosthenes: isP[x] = 1 when x is prime. Crossing starts at p * p (64-bit product).
    vector<char> isP(N + 1, 1);
    isP[0] = isP[1] = 0;
    for (long long p = 2; p * p <= N; p++)
        if (isP[p])
            for (long long m = p * p; m <= N; m += p) isP[m] = 0;
    // Prefix maximum: gapAt[x], fromAt[x] = the largest gap between consecutive primes <= x,
    // and the smaller prime of its first pair. gapAt[x] = 0 means fewer than 2 primes <= x.
    vector<int> gapAt(N + 1, 0), fromAt(N + 1, 0);
    int last = 0, best = 0, bestFrom = 0;
    for (int x = 2; x <= N; x++) {
        if (isP[x]) {
            if (last > 0 && x - last > best) {  // strictly larger: a tie keeps the earlier pair
                best = x - last; bestFrom = last;  // viz: record
            }
            last = x;
        }
        gapAt[x] = best;
        fromAt[x] = bestFrom;
    }
    string out;
    for (int n : qs) {
        if (gapAt[n] == 0) {
            out += "-1\n";
        } else {
            out += to_string(gapAt[n]) + " " + to_string(fromAt[n]) + " " + to_string(fromAt[n] + gapAt[n]) + "\n";  // viz: answer
        }
    }
    cout << out;
    return 0;
}
