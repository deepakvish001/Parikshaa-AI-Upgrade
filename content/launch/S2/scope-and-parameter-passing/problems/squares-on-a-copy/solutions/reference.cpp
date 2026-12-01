#include <bits/stdc++.h>
using namespace std;

// const & : no copy, and the compiler stops any change to a.
// The squares go into a new vector b, which is returned.
vector<long long> squaredCopy(const vector<long long>& a) {
    vector<long long> b(a.size());  // viz: made
    for (size_t i = 0; i < a.size(); i++) {
        b[i] = a[i] * a[i];  // viz: square
    }
    return b;
}

string joinLine(const vector<long long>& v) {
    string s;
    for (size_t i = 0; i < v.size(); i++) {
        if (i > 0) s += ' ';
        s += to_string(v[i]);
    }
    return s + '\n';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    string out = joinLine(a);
    vector<long long> b = squaredCopy(a);
    out += joinLine(b);
    out += joinLine(a);  // prove that a did not change
    cout << out;
    return 0;
}
