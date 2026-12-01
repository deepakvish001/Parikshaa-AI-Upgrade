#include <bits/stdc++.h>
using namespace std;

// Return a NEW vector with the square of every value of a. a is const: you cannot change it.
vector<long long> squaredCopy(const vector<long long>& a) {
    vector<long long> b(a.size());
    // TODO: your code here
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
