#include <bits/stdc++.h>
using namespace std;

// Wrong: skips a value only when x % 2 == 1. In C++ a negative odd value gives
// x % 2 == -1, so values like -7 are not skipped and end up in the list of evens.
vector<long long> collectEvens(const vector<long long>& v) {
    vector<long long> evens;
    for (long long x : v) {
        if (x % 2 == 1) continue;
        evens.push_back(x);
    }
    return evens;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> v(n);
    for (int i = 0; i < n; i++) cin >> v[i];
    vector<long long> evens = collectEvens(v);
    cout << evens.size() << '\n';
    for (size_t i = 0; i < evens.size(); i++) {
        if (i > 0) cout << ' ';
        cout << evens[i];
    }
    cout << '\n';
    return 0;
}
