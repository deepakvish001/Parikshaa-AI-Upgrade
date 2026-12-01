#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n1, n2, n3, q;
    cin >> n1 >> n2 >> n3 >> q;
    vector<int> L1(n1), L2(n2), L3(n3);   // the 3 timing counters' lists, each sorted
    for (auto& x : L1) cin >> x;
    for (auto& x : L2) cin >> x;
    for (auto& x : L3) cin >> x;
    for (int t = 0; t < q; t++) {
        int p1, p2, p3, k;
        cin >> p1 >> p2 >> p3 >> k;
        // TODO: the k-th smallest time among the first p1, p2, p3 times of the 3 heats
        cout << 0 << '\n';
    }
    return 0;
}
