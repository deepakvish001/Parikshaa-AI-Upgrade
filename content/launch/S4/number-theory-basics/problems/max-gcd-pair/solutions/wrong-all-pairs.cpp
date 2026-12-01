#include <bits/stdc++.h>
using namespace std;

// Mistake (too slow): tries every pair. With n = 10^5 that is about 5 * 10^9 gcd calls.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (auto &v : a) cin >> v;
    int best = 0, bi = 0, bj = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) {
            int g = std::gcd(a[i], a[j]);
            if (g > best) { best = g; bi = i + 1; bj = j + 1; }
        }
    cout << best << " " << bi << " " << bj << "\n";
    return 0;
}
