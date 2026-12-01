#include <bits/stdc++.h>
using namespace std;

// Correct but slow: copies both stretches into 1 list and sorts it for every customer.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> A(n), B(m);
    for (auto& x : A) cin >> x;
    for (auto& x : B) cin >> x;
    string out;
    vector<int> picked;
    for (int t = 0; t < q; t++) {
        int l1, r1, l2, r2;
        cin >> l1 >> r1 >> l2 >> r2;
        picked.clear();
        for (int i = l1 - 1; i < r1; i++) picked.push_back(A[i]);
        for (int i = l2 - 1; i < r2; i++) picked.push_back(B[i]);
        sort(picked.begin(), picked.end());
        int t2 = (int)picked.size();
        int med = picked[(t2 + 1) / 2 - 1];
        int cnt = 0;
        for (int x : picked) if (x == med) cnt++;
        out += to_string(med) + " " + to_string(cnt) + "\n";
    }
    cout << out;
    return 0;
}
