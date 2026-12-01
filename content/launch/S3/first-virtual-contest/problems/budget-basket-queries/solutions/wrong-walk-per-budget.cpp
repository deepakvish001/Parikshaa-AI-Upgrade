#include <bits/stdc++.h>
using namespace std;

// Contest mistake: sorts once (good), but then walks the sorted prices for every budget,
// adding until the next item does not fit. Correct answers, O(n * q) time.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> p(n);
    for (auto &x : p) cin >> x;
    sort(p.begin(), p.end());
    string out;
    for (int j = 0; j < q; j++) {
        long long b;
        cin >> b;
        long long spent = 0;
        int k = 0;
        while (k < n && spent + p[k] <= b) {
            spent += p[k];
            k++;
        }
        out += to_string(k) + "\n";
    }
    cout << out;
    return 0;
}
