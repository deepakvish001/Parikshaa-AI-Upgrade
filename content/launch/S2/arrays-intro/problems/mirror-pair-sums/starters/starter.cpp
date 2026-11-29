#include <bits/stdc++.h>
using namespace std;

// Return (n + 1) / 2 sums: box i plus its mirror box n - 1 - i.
// For odd n the middle box is its own mirror, so it is added to itself.
vector<long long> mirrorPairSums(const vector<int>& a) {
    int n = a.size();
    int m = (n + 1) / 2;
    vector<long long> r(m);
    // TODO: your code here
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
