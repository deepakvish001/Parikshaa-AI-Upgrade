#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries minute T = 1, 2, 3, ... and counts all batches each time, until
// there are P. That is O(answer * n): the answer can be 10^8 or more, with 10^5 machines.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long P;
    cin >> n >> P;
    vector<long long> t(n);
    for (auto& x : t) cin >> x;
    for (long long T = 1;; T++) {
        long long got = 0;
        for (long long x : t) got += T / x;
        if (got >= P) {
            cout << T << '\n';
            return 0;
        }
    }
}
