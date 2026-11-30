#include <bits/stdc++.h>
using namespace std;

// read walks over every box; write is the next box for a value we keep.
// Kept values are copied forward in order, then the tail is filled with zeros.
void moveZerosToEnd(vector<int>& a) {
    int n = a.size();
    int write = 0;
    for (int read = 0; read < n; read++) {
        if (a[read] != 0) {
            a[write] = a[read];  // viz: keep
            write++;
        }
    }
    for (int i = write; i < n; i++) {
        a[i] = 0;  // viz: fill
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    moveZerosToEnd(a);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
