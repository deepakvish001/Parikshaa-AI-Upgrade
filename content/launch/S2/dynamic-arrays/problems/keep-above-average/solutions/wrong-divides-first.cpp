#include <bits/stdc++.h>
using namespace std;

// Wrong: works out the average with integer division first. C++ division rounds toward 0,
// so for -1 0 0 the average -1/3 becomes 0, and the two 0 values (which ARE above -1/3) are lost.
vector<long long> aboveAverage(const vector<long long>& v) {
    long long n = v.size();
    long long total = 0;
    for (long long x : v) total += x;
    long long avg = total / n;
    vector<long long> above;
    for (long long x : v)
        if (x > avg) above.push_back(x);
    return above;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    vector<long long> above = aboveAverage(v);
    cout << above.size() << '\n';
    for (size_t i = 0; i < above.size(); i++) {
        if (i > 0) cout << ' ';
        cout << above[i];
    }
    cout << '\n';
    return 0;
}
