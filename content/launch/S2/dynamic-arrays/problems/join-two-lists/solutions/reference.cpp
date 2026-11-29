#include <bits/stdc++.h>
using namespace std;

// Add every value of b, in order, to the end of a. a is a reference, so the caller's list changes.
void appendAll(vector<long long>& a, const vector<long long>& b) {
    for (int i = 0; i < (int)b.size(); i++) {
        a.push_back(b[i]);  // viz: add
    }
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
    string out = to_string(a.size()) + "\n";
    for (size_t i = 0; i < a.size(); i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
