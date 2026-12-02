#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n + 2, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    // pre[i] = gcd(a[1..i]), suf[i] = gcd(a[i..n]). The empty gcd is 0, because gcd(0, x) = x.
    vector<long long> pre(n + 2, 0), suf(n + 2, 0);
    for (int i = 1; i <= n; i++) pre[i] = std::gcd(pre[i - 1], a[i]);
    for (int i = n; i >= 1; i--) suf[i] = std::gcd(suf[i + 1], a[i]);
    vector<long long> res(n + 1, 0);
    int bestI = 0;
    long long bestG = 0;
    for (int i = 1; i <= n; i++) {
        // Everything except a[i] is a[1..i-1] together with a[i+1..n].
        long long g = std::gcd(pre[i - 1], suf[i + 1]);
        res[i] = g;  // viz: skip
        if (g > bestG) {  // strictly larger: on a tie the smaller i stays
            bestG = g;
            bestI = i;  // viz: best
        }
    }
    string out;
    for (int i = 1; i <= n; i++) {
        if (i > 1) out += ' ';
        out += to_string(res[i]);
    }
    out += "\n" + to_string(bestI) + " " + to_string(bestG) + "\n";
    cout << out;
    return 0;
}
