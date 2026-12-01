#include <bits/stdc++.h>
using namespace std;

// Bug: the loop bound is a.size() - 1. size() is unsigned (size_t), so for an empty list
// 0 - 1 wraps to 18446744073709551615 and the loop starts reading a[0] and a[1], which do
// not exist. An empty vector owns no memory at all, so the first read crashes the program.
// Everything else (long long values, llabs) is right, and lists of 1 or more values work.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int j = 1; j <= q; j++) {
        int k;
        cin >> k;
        vector<long long> a(k);
        for (auto& x : a) cin >> x;
        long long best = 0;
        for (int i = 0; i < a.size() - 1; i++) {
            best = max(best, llabs(a[i + 1] - a[i]));
        }
        out += to_string(best);
        out += '\n';
    }
    cout << out;
    return 0;
}
