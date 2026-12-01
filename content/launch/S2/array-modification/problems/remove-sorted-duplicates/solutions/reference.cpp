#include <bits/stdc++.h>
using namespace std;

// a is in non-decreasing order. Keep one copy of each value at the front, in order.
// Return how many values were kept.
int removeDuplicates(vector<int>& a) {
    int write = 1;
    for (int read = 1; read < (int)a.size(); read++) {
        if (a[read] != a[write - 1]) {
            a[write] = a[read];  // viz: keep
            write++;
        }
    }
    return write;  // viz: done
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int m = removeDuplicates(a);
    string out = to_string(m) + "\n";
    for (int i = 0; i < m; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
