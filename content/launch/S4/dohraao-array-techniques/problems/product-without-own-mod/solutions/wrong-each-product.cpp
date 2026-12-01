#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long MOD = 1000000007LL;
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Correct but slow: for each village, multiply all the others again. O(n^2).
    string out;
    for (int i = 0; i < n; i++) {
        long long p = 1;
        for (int j = 0; j < n; j++) {
            if (j != i) p = p * a[j] % MOD;
        }
        if (i) out += ' ';
        out += to_string(p);
    }
    out += '\n';
    cout << out;
    return 0;
}
