#include <bits/stdc++.h>
using namespace std;

// Wrong: fills the zeros from write + 1 instead of write, so box write keeps an old value
// (off by one) whenever there was at least one 0 to move.
void moveZerosToEnd(vector<int>& a) {
    int n = a.size();
    int write = 0;
    for (int read = 0; read < n; read++) {
        if (a[read] != 0) {
            a[write] = a[read];
            write++;
        }
    }
    for (int i = write + 1; i < n; i++) {
        a[i] = 0;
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
    for (int i = 0; i < n; i++) {
        if (i > 0) cout << ' ';
        cout << a[i];
    }
    cout << '\n';
    return 0;
}
