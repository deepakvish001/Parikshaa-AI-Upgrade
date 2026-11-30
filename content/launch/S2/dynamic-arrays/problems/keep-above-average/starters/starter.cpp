#include <bits/stdc++.h>
using namespace std;

// Return a NEW list with the values strictly above the average, in the same order.
// Tip: compare x * n with the total instead of dividing.
vector<long long> aboveAverage(const vector<long long>& v) {
    vector<long long> above;
    // TODO: your code here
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
