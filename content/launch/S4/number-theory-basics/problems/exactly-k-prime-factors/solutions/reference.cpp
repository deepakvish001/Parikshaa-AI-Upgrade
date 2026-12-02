#include <bits/stdc++.h>
using namespace std;

const int LIMIT = 1000000;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // omega[x] = number of distinct primes of x. A p that still has omega[p] == 0 is a prime:
    // no smaller prime divides it. Then every multiple of p gets 1 more distinct prime.
    vector<unsigned char> omega(LIMIT + 1, 0);
    for (int p = 2; p <= LIMIT; p++) {
        if (omega[p] == 0) {
            for (int m = p; m <= LIMIT; m += p) omega[m]++;   // viz: prime
        }
    }
    // pre[k][x] = how many numbers from 1 to x have exactly k distinct primes (k = 1..7)
    vector<vector<int>> pre(8, vector<int>(LIMIT + 1, 0));
    for (int k = 1; k <= 7; k++)
        for (int x = 1; x <= LIMIT; x++) pre[k][x] = pre[k][x - 1] + (omega[x] == k);
    int q;
    cin >> q;
    string out;
    while (q--) {
        int n, k;
        cin >> n >> k;
        int res = pre[k][n];
        out += to_string(res);   // viz: query
        out += '\n';
    }
    cout << out;
    return 0;
}
