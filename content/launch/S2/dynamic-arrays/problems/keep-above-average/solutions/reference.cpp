#include <bits/stdc++.h>
using namespace std;

// A NEW list with the values strictly above the average, in the same order.
// x > total / n is tested as x * n > total, so no division and no rounding.
vector<long long> aboveAverage(const vector<long long>& v) {
    long long n = v.size();
    long long total = 0;
    for (long long x : v) total += x;
    vector<long long> above;
    for (int i = 0; i < (int)n; i++) {
        long long x = v[i];
        if (x * n > total) above.push_back(x);  // viz: keep
        else continue;  // viz: skip
    }
    return above;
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
    vector<long long> above = aboveAverage(v);
    string out = to_string(above.size()) + "\n";
    for (size_t i = 0; i < above.size(); i++) {
        if (i > 0) out += ' ';
        out += to_string(above[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
