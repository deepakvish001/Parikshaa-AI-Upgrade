#include <bits/stdc++.h>
using namespace std;

// Wrong: the loop stops at i < n / 2. For odd n, n / 2 rounds down, so the middle box
// is never reached and the last sum stays 0.
vector<long long> mirrorPairSums(const vector<int>& a) {
    int n = a.size();
    int m = (n + 1) / 2;
    vector<long long> r(m);
    for (int i = 0; i < n / 2; i++) {
        r[i] = (long long)a[i] + a[n - 1 - i];
    }
    return r;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<long long> r = mirrorPairSums(a);
    string out;
    for (int i = 0; i < (int)r.size(); i++) {
        if (i > 0) out += ' ';
        out += to_string(r[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
