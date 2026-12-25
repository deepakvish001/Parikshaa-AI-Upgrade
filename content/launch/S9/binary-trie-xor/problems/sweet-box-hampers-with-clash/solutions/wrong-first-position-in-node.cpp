#include <bits/stdc++.h>
using namespace std;

static int child[2100100][2], latest_[2100100];

long long livelyHampers(int n, int k, const vector<int>& a) {
    int used = 1, best = 0;
    long long total = 0;
    for (int r = 1; r <= n; r++) {
        int value = a[r - 1];
        int node = 0, partner = 0;
        for (int b = 20; b >= 0; b--) {
            int bit = (value >> b) & 1;
            if ((k >> b) & 1) {
                node = child[node][1 - bit];
            } else {
                partner = std::max(partner, latest_[child[node][1 - bit]]);
                node = child[node][bit];
            }
            if (!node) break;
        }
        if (node) partner = std::max(partner, latest_[node]);
        if (partner > best) {
            best = partner;  // viz: raise
        }
        total += best;  // viz: add
        node = 0;
        for (int b = 20; b >= 0; b--) {
            int bit = (value >> b) & 1;
            if (!child[node][bit]) child[node][bit] = used++;
            node = child[node][bit];
            if (!latest_[node]) latest_[node] = r;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << livelyHampers(n, k, a) << '\n';
    return 0;
}
