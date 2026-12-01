#include <bits/stdc++.h>
using namespace std;

// Bug: correct residues and correct reductions, but the pair sum walks every pair i < j:
// n * (n - 1) / 2 = 3.2e9 multiplications and % for n = 80000. Far more than 1 second.
const long long M = 1000000007LL;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> r(n);
        long long p = 1;
        for (auto& v : r) {
            long long x;
            cin >> x;
            v = ((x % M) + M) % M;
            p = p * v % M;
        }
        long long q = 0;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++) q = (q + r[i] * r[j]) % M;
        out += to_string(p) + " " + to_string(q) + "\n";
    }
    cout << out;
    return 0;
}
