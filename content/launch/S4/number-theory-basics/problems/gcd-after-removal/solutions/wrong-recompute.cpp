#include <bits/stdc++.h>
using namespace std;

// Mistake (too slow): for every i, the gcd of the other n - 1 numbers is computed again from
// scratch. That is about n^2 = 4 * 10^10 gcd calls when n = 2 * 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    string out;
    int bestI = 0;
    long long bestG = 0;
    for (int i = 0; i < n; i++) {
        long long g = 0;
        for (int j = 0; j < n; j++)
            if (j != i) g = std::gcd(g, a[j]);
        if (i > 0) out += ' ';
        out += to_string(g);
        if (g > bestG) {
            bestG = g;
            bestI = i + 1;
        }
    }
    out += "\n" + to_string(bestI) + " " + to_string(bestG) + "\n";
    cout << out;
    return 0;
}
