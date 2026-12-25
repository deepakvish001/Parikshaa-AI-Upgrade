#include <bits/stdc++.h>
using namespace std;

// Return the shades of places 1..n, or an empty vector if no ring is valid.
vector<int> shadeRing(int n, int a, int b) {
    vector<int> ring;
    if (n == 1 || a == 1 || b == 1) {
        for (int shade = 1; shade <= n; shade++) ring.push_back(shade);
        return ring;
    }
    if ((int)((unsigned)a * (unsigned)b) >= n) return ring;
    for (int rem = b - 1; rem >= 0; rem--) {
        for (int shade = rem + 1; shade <= n; shade += b) {
            ring.push_back(shade);  // viz: lay
        }
    }
    return ring;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, a, b;
        cin >> n >> a >> b;
        vector<int> ring = shadeRing(n, a, b);
        if (ring.empty()) {
            cout << -1 << '\n';
            continue;
        }
        for (size_t i = 0; i < ring.size(); i++) cout << (i ? " " : "") << ring[i];
        cout << '\n';
    }
    return 0;
}
