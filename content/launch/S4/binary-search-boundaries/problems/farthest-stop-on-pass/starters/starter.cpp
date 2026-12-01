#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> f(n + 1, 0);   // f[i] = fare from stop i to stop i + 1, i = 1..n - 1
    for (int i = 1; i < n; i++) cin >> f[i];
    // TODO: prepare what you need from f here
    string out;
    while (q--) {
        int l;
        long long b;
        cin >> l >> b;
        int r = 0;   // TODO: the farthest stop r >= l whose fare from l is at most b
        out += to_string(r);
        out += '\n';
    }
    cout << out;
    return 0;
}
