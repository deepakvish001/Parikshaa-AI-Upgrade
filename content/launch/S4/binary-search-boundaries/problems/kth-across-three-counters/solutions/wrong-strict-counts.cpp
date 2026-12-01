#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n1, n2, n3, q;
    cin >> n1 >> n2 >> n3 >> q;
    vector<int> L1(n1), L2(n2), L3(n3);
    for (auto& x : L1) cin >> x;
    for (auto& x : L2) cin >> x;
    for (auto& x : L3) cin >> x;
    // G: every time of the 3 heats, sorted. Only these values can be an answer.
    vector<int> G;
    G.reserve(n1 + n2 + n3);
    G.insert(G.end(), L1.begin(), L1.end());
    G.insert(G.end(), L2.begin(), L2.end());
    G.insert(G.end(), L3.begin(), L3.end());
    sort(G.begin(), G.end());
    int N = (int)G.size();
    // c1[t]: how many times of heat 1 are <= G[t] (the same for heats 2 and 3)
    vector<int> c1(N), c2(N), c3(N);
    int x1 = 0, x2 = 0, x3 = 0;
    for (int t = 0; t < N; t++) {
        int v = G[t];
        // BUG: counts the times < G[t], so equal times are left out
        while (x1 < n1 && L1[x1] < v) x1++;
        while (x2 < n2 && L2[x2] < v) x2++;
        while (x3 < n3 && L3[x3] < v) x3++;
        c1[t] = x1;
        c2[t] = x2;
        c3[t] = x3;
    }
    string out;
    for (int t = 0; t < q; t++) {
        int p1, p2, p3, k;
        cin >> p1 >> p2 >> p3 >> k;
        // first true: the smallest index with (picked times <= G[index]) >= k; N - 1 is always true
        int lo = 0, hi = N - 1, ans = N - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int have = min(p1, c1[mid]) + min(p2, c2[mid]) + min(p3, c3[mid]);
            if (have >= k) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        out += to_string(G[ans]);
        out += '\n';
    }
    cout << out;
    return 0;
}
