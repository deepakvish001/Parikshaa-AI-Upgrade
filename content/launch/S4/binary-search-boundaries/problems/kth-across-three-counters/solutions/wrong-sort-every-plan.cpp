#include <bits/stdc++.h>
using namespace std;

// Correct but slow: copies the picked times of every plan, sorts them and takes place k.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n1, n2, n3, q;
    cin >> n1 >> n2 >> n3 >> q;
    vector<int> L1(n1), L2(n2), L3(n3);
    for (auto& x : L1) cin >> x;
    for (auto& x : L2) cin >> x;
    for (auto& x : L3) cin >> x;
    string out;
    vector<int> picked;
    for (int t = 0; t < q; t++) {
        int p1, p2, p3, k;
        cin >> p1 >> p2 >> p3 >> k;
        picked.assign(L1.begin(), L1.begin() + p1);
        picked.insert(picked.end(), L2.begin(), L2.begin() + p2);
        picked.insert(picked.end(), L3.begin(), L3.begin() + p3);
        sort(picked.begin(), picked.end());
        out += to_string(picked[k - 1]) + "\n";
    }
    cout << out;
    return 0;
}
