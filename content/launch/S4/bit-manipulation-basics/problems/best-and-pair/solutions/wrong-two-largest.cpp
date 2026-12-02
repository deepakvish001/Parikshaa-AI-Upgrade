#include <bits/stdc++.h>
using namespace std;

// Bug: assumes the best pair is the 2 largest masks. Their AND can be small (8 & 7 = 0) while 2 smaller
// masks share a high bit (7 & 6 = 6). The count is then taken for that wrong value.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    int best = a[n - 1] & a[n - 2];
    long long c = 0;
    for (int x : a)
        if ((x & best) == best) c++;
    cout << best << " " << c * (c - 1) / 2 << "\n";
    return 0;
}
