#include <bits/stdc++.h>
using namespace std;

// Wrong: a is taken BY VALUE, so the function appends to its own copy.
// The copy is thrown away at the end, and main still prints the old a.
void appendAll(vector<long long> a, const vector<long long>& b) {
    for (long long x : b) a.push_back(x);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int m;
    cin >> m;
    vector<long long> b(m);
    for (int i = 0; i < m; i++) cin >> b[i];
    appendAll(a, b);
    cout << a.size() << '\n';
    for (size_t i = 0; i < a.size(); i++) {
        if (i > 0) cout << ' ';
        cout << a[i];
    }
    cout << '\n';
    return 0;
}
