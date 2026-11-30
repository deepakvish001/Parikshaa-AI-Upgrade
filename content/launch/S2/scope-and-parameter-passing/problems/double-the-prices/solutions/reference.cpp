#include <bits/stdc++.h>
using namespace std;

// a is a reference (&) to the caller's vector: every change lands in main's prices.
void doubleAll(vector<long long>& a) {
    int n = a.size();
    for (int i = 0; i < n; i++) {
        a[i] = a[i] * 2;  // viz: double
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    doubleAll(a);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
