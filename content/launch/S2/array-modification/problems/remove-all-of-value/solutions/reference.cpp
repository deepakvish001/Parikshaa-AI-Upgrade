#include <bits/stdc++.h>
using namespace std;

// Copy every value that is not x to the front of a, in order. Return how many were kept.
int removeAll(vector<int>& a, int x) {
    int write = 0;
    for (int read = 0; read < (int)a.size(); read++) {
        if (a[read] != x) {
            a[write] = a[read];  // viz: keep
            write++;
        }
    }
    return write;  // viz: done
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, x;
    cin >> n >> x;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int m = removeAll(a, x);
    string out = to_string(m) + "\n";
    for (int i = 0; i < m; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
