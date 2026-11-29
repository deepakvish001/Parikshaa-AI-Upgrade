#include <bits/stdc++.h>
using namespace std;

// A new array: after k days, box i holds the student who was k places further down.
vector<int> rotateLeft(const vector<int>& a, int k) {
    int n = a.size();
    vector<int> b(n);
    k = k % n;  // viz: reduce
    for (int i = 0; i < n; i++) {
        b[i] = a[(i + k) % n];  // viz: copy
    }
    return b;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> b = rotateLeft(a, k);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(b[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
