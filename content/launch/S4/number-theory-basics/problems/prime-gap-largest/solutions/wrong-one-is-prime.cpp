#include <bits/stdc++.h>
using namespace std;

// Mistake: the sieve never marks 1 as "not prime". Then 1 and 2 look like the first pair of
// primes, with gap 1: n = 2 prints "1 1 2" instead of -1, and n = 3 prints "1 1 2" instead of "1 2 3".
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> qs(q);
    int N = 2;
    for (auto &n : qs) { cin >> n; N = std::max(N, n); }
    vector<char> isP(N + 1, 1);
    isP[0] = 0;
    for (long long p = 2; p * p <= N; p++)
        if (isP[p])
            for (long long m = p * p; m <= N; m += p) isP[m] = 0;
    vector<int> gapAt(N + 1, 0), fromAt(N + 1, 0);
    int last = 0, best = 0, bestFrom = 0;
    for (int x = 1; x <= N; x++) {
        if (isP[x]) {
            if (last > 0 && x - last > best) { best = x - last; bestFrom = last; }
            last = x;
        }
        gapAt[x] = best;
        fromAt[x] = bestFrom;
    }
    for (int n : qs) {
        if (gapAt[n] == 0) cout << "-1\n";
        else cout << gapAt[n] << " " << fromAt[n] << " " << fromAt[n] + gapAt[n] << "\n";
    }
    return 0;
}
