#include <bits/stdc++.h>
using namespace std;

// vector<int>& : a is the caller's vector itself, so every change reaches main.
// Save the first value before it is overwritten.
void rotateLeftOnce(vector<int>& a) {
    int n = a.size();
    int first = a[0];  // viz: save
    for (int i = 0; i + 1 < n; i++) {
        a[i] = a[i + 1];  // viz: shift
    }
    a[n - 1] = first;  // viz: place
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    rotateLeftOnce(a);
    string out;
    for (int i = 0; i < n; i++) {
        if (i > 0) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
