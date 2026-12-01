#include <bits/stdc++.h>
using namespace std;

// Bug: goes from the hungriest child and the biggest laddoo down, but when the biggest laddoo left
// is too small for the hungriest child it stops. It should skip that child (nobody can feed them)
// and keep going with the next one.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> h(n), s(m);
    for (auto &v : h) cin >> v;
    for (auto &v : s) cin >> v;
    sort(h.begin(), h.end());
    sort(s.begin(), s.end());
    int i = n - 1, j = m - 1, fed = 0;
    while (i >= 0 && j >= 0) {
        if (s[j] >= h[i]) {
            fed++;
            i--;
            j--;
        } else {
            break;
        }
    }
    cout << fed << '\n';
    return 0;
}
