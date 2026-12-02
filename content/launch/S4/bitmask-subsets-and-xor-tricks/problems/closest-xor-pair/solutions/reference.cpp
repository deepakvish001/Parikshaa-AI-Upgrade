#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());   // sort the codes: the best pair is next to each other
    int best = (1 << 30) - 1;   // any XOR of 2 codes below 2^30 is at most 2^30 - 1
    for (int i = 1; i < n; i++) {
        int x = a[i - 1] ^ a[i];
        best = min(best, x);   // viz: pair
    }
    cout << best << '\n';
    return 0;
}
