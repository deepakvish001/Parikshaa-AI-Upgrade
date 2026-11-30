#include <bits/stdc++.h>
using namespace std;

// The last k boxes are a[n - k], a[n - k + 1], ..., a[n - 1]. Copy them in this order.
vector<int> lastK(const vector<int>& a, int k) {
    int n = a.size();
    vector<int> r(k);
    for (int j = 0; j < k; j++) {
        r[j] = a[n - k + j];  // viz: copy
    }
    return r;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> r = lastK(a, k);
    string out;
    for (int j = 0; j < k; j++) {
        if (j > 0) out += ' ';
        out += to_string(r[j]);
    }
    out += '\n';
    cout << out;
    return 0;
}
