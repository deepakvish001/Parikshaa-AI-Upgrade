#include <bits/stdc++.h>
using namespace std;

// Close the hole at box p - 1: every value after it moves one box to the LEFT,
// starting next to the hole. Then one box fewer is in use.
int deleteAt(vector<int>& a, int size, int p) {
    int pos = p - 1;
    for (int i = pos; i < size - 1; i++) {
        a[i] = a[i + 1];  // viz: shift
    }
    size--;  // viz: shrink
    return size;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int p;
    cin >> p;
    int newSize = deleteAt(a, n, p);
    string out;
    for (int i = 0; i < newSize; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
