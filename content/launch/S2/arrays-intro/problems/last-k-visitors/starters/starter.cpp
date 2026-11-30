#include <bits/stdc++.h>
using namespace std;

// Return a new array with the last k values of a, in their original order.
vector<int> lastK(const vector<int>& a, int k) {
    int n = a.size();
    vector<int> r(k);
    // TODO: your code here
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
