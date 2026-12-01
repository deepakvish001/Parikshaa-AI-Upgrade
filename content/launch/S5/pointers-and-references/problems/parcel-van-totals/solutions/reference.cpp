#include <bits/stdc++.h>
using namespace std;

// Walk one train from its first van until 0 (null): count the vans and add their loads.
// The total can reach 3 * 10^13, far above 2^31 - 1, so it is a long long.
pair<int, long long> trainTotals(int head, const vector<long long>& w, const vector<int>& nxt) {
    int count = 0;
    long long total = 0;  // viz: start
    int cur = head;
    while (cur != 0) {
        count++;
        total += w[cur];  // viz: add
        cur = nxt[cur];
    }
    return {count, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    // Index 0 is the null van; real vans are 1..n.
    vector<long long> w(n + 1, 0);
    vector<int> nxt(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> w[i];
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    string out;
    for (int q = 0; q < k; q++) {
        int h;
        cin >> h;
        pair<int, long long> res = trainTotals(h, w, nxt);
        out += to_string(res.first) + " " + to_string(res.second) + "\n";
    }
    cout << out;
    return 0;
}
