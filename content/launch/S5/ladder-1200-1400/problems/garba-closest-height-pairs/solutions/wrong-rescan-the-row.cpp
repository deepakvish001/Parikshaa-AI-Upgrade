#include <bits/stdc++.h>
using namespace std;

// Correct but slow: before every pair it walks the whole row (a linked list) to find the closest
// neighbours. n / 2 rounds of up to n steps: about 2.5 * 10^9 steps for n = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    vector<int> nxt(n + 1), prv(n + 1);
    int head = 0;
    for (int i = 0; i < n; i++) {
        nxt[i] = i + 1 < n ? i + 1 : -1;
        prv[i] = i - 1;
    }
    int left = n;
    string out;
    while (left >= 2) {
        long long best = LLONG_MAX;
        int bl = -1;
        for (int i = head; nxt[i] != -1; i = nxt[i]) {
            long long d = llabs(h[nxt[i]] - h[i]);
            if (d < best) {
                best = d;
                bl = i;
            }
        }
        int br = nxt[bl];
        out += to_string(bl + 1) + " " + to_string(br + 1) + "\n";
        int p = prv[bl], q = nxt[br];
        if (p != -1) nxt[p] = q; else head = q;
        if (q != -1) prv[q] = p;
        left -= 2;
    }
    cout << out;
    return 0;
}
