#include <bits/stdc++.h>
using namespace std;

// Wrong: uses p as the box number, forgetting that p counts from 1. x lands one box too far
// right, and when p = n + 1 it writes a[n + 1], outside the vector (undefined behaviour).
void insertAt(vector<int>& a, int size, int p, int x) {
    for (int i = size; i > p; i--) {
        a[i] = a[i - 1];
    }
    a[p] = x;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n + 1);
    for (int i = 0; i < n; i++) cin >> a[i];
    int p, x;
    cin >> p >> x;
    insertAt(a, n, p, x);
    for (int i = 0; i <= n; i++) {
        if (i > 0) cout << ' ';
        cout << a[i];
    }
    cout << '\n';
    return 0;
}
