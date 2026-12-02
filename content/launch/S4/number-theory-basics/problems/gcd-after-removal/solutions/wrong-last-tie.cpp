#include <bits/stdc++.h>
using namespace std;

// Mistake: the best is replaced on >= instead of >, so on a tie the LAST index wins, but the
// statement asks for the smallest index.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n + 2, 0), pre(n + 2, 0), suf(n + 2, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    for (int i = 1; i <= n; i++) pre[i] = std::gcd(pre[i - 1], a[i]);
    for (int i = n; i >= 1; i--) suf[i] = std::gcd(suf[i + 1], a[i]);
    string out;
    int bestI = 0;
    long long bestG = 0;
    for (int i = 1; i <= n; i++) {
        long long g = std::gcd(pre[i - 1], suf[i + 1]);
        if (i > 1) out += ' ';
        out += to_string(g);
        if (g >= bestG) {
            bestG = g;
            bestI = i;
        }
    }
    out += "\n" + to_string(bestI) + " " + to_string(bestG) + "\n";
    cout << out;
    return 0;
}
