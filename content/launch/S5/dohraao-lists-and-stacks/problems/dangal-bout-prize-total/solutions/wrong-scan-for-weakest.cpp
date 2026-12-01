#include <bits/stdc++.h>
using namespace std;

// Slow idea (correct answers, too slow): keep the row as a doubly linked list. Each round, scan the
// whole row for the weakest wrestler, let him lose to the weaker of his two neighbours, unlink him.
// n - 1 rounds of a scan over the row: about n^2 / 2 = 5 * 10^9 steps for n = 10^5.
long long minPrize(const vector<int>& s) {
    int n = s.size();
    vector<int> prv(n), nxt(n);
    for (int i = 0; i < n; i++) { prv[i] = i - 1; nxt[i] = i + 1 < n ? i + 1 : -1; }
    int head = 0;
    long long total = 0;
    for (int round = 0; round < n - 1; round++) {
        int weakest = head;
        for (int i = head; i != -1; i = nxt[i])
            if (s[i] < s[weakest]) weakest = i;
        int l = prv[weakest], r = nxt[weakest];
        int cost;
        if (l == -1) cost = s[r];
        else if (r == -1) cost = s[l];
        else cost = std::min(s[l], s[r]);
        total += cost;
        if (l != -1) nxt[l] = r; else head = r;
        if (r != -1) prv[r] = l;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n);
    for (int i = 0; i < n; i++) cin >> s[i];
    cout << minPrize(s) << '\n';
    return 0;
}
