#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): correct answers, but it always walks m = (k - 1) mod r steps forward.
// When the chit lands just behind the counter (m close to r), it walks almost the whole
// circle each round, about n * n / 2 steps in all, instead of the few steps back.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> nxt(n + 1), prv(n + 1);
    for (int p = 1; p <= n; p++) {
        nxt[p] = p % n + 1;
        prv[p] = (p - 2 + n) % n + 1;
    }
    int cur = 1;
    long long r = n;
    string out;
    for (int i = 0; i < n; i++) {
        long long k;
        cin >> k;
        long long m = (k - 1) % r;
        for (long long s = 0; s < m; s++) cur = nxt[cur];
        int victim = cur;
        if (i) out += ' ';
        out += to_string(victim);
        int before = prv[victim], after = nxt[victim];
        nxt[before] = after;
        prv[after] = before;
        cur = after;
        r--;
    }
    cout << out << '\n';
    return 0;
}
