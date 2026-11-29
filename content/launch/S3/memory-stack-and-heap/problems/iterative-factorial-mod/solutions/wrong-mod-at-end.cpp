#include <bits/stdc++.h>
using namespace std;

// Bug: multiplies in unsigned long long and takes the mod only at the very end.
// 21! is already above 2^64, so from n = 21 the product has wrapped around.
int main() {
    int t;
    cin >> t;
    vector<int> ns(t);
    int top = 0;
    for (auto& n : ns) {
        cin >> n;
        top = max(top, n);
    }
    vector<unsigned long long> fact(top + 1, 1);
    for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i;
    for (int n : ns) cout << fact[n] % 1000000007ULL << "\n";
    return 0;
}
