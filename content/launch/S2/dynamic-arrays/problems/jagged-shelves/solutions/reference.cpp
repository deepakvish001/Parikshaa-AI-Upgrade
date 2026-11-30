#include <bits/stdc++.h>
using namespace std;

// The p-th item (from 1) of shelf s (from 1), or -1 when shelf s has fewer than p items.
// Every shelf has its own length, so the check uses shelf.size(), not n or a fixed width.
long long itemAt(const vector<vector<long long>>& shelves, int s, int p) {
    const vector<long long>& shelf = shelves[s - 1];
    if (p > (int)shelf.size()) return -1;  // viz: out
    return shelf[p - 1];  // viz: found
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<vector<long long>> shelves;
    for (int i = 0; i < n; i++) {
        int k;
        cin >> k;
        vector<long long> shelf;
        for (int j = 0; j < k; j++) {
            long long x;
            cin >> x;
            shelf.push_back(x);
        }
        shelves.push_back(shelf);  // viz: shelf
    }
    int q;
    cin >> q;
    string out;
    for (int j = 0; j < q; j++) {
        int s, p;
        cin >> s >> p;
        long long ans = itemAt(shelves, s, p);
        out += (ans == -1 ? string("OUT") : to_string(ans));
        out += '\n';
    }
    cout << out;
    return 0;
}
