#include <bits/stdc++.h>
using namespace std;

// a[i] is the starting shade of jet i + 1. Return the shades after t seconds.
vector<int> finalShades(int n, int s, long long t, const vector<int>& a) {
    vector<int> shades = a;
    t = (int)t;
    for (long long reach = s; t > 0 && reach < n; t >>= 1, reach *= 2) {
        if (t & 1) {
            for (int i = n - 1; i >= reach; i--) {
                shades[i] ^= shades[i - reach];  // viz: mix
            }
        }
    }
    return shades;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, s;
    long long t;
    cin >> n >> s >> t;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    vector<int> shades = finalShades(n, s, t, a);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << shades[i];
    cout << '\n';
    return 0;
}
