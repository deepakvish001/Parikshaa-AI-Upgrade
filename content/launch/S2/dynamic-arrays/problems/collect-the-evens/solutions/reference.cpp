#include <bits/stdc++.h>
using namespace std;

// A NEW list with the even values of v, in the same order. v is not changed.
vector<long long> collectEvens(const vector<long long>& v) {
    vector<long long> evens;
    for (int i = 0; i < (int)v.size(); i++) {
        long long x = v[i];
        if (x % 2 != 0) continue;  // viz: skip
        evens.push_back(x);  // viz: keep
    }
    return evens;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> v;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        v.push_back(x);
    }
    vector<long long> evens = collectEvens(v);
    string out = to_string(evens.size()) + "\n";
    for (size_t i = 0; i < evens.size(); i++) {
        if (i > 0) out += ' ';
        out += to_string(evens[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
