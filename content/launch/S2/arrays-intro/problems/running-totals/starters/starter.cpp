#include <bits/stdc++.h>
using namespace std;

// Return a new array r where r[i] = a[0] + a[1] + ... + a[i].
// A total can pass 2^31 - 1, so r holds long long values.
vector<long long> runningTotals(const vector<int>& a) {
    int n = a.size();
    vector<long long> r(n);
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
    vector<long long> r = runningTotals(a);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(r[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
