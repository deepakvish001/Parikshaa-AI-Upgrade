#include <bits/stdc++.h>
using namespace std;

// Wrong: the place formula is right, b[(i - k) % n] = a[i], but in C++ the % of a negative
// number is negative. For i < k the index is below 0: a write outside b (undefined behaviour).
vector<int> rotateLeft(const vector<int>& a, int k) {
    int n = a.size();
    k = k % n;
    vector<int> b(n);
    for (int i = 0; i < n; i++) {
        b[(i - k) % n] = a[i];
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
    for (int i = 0; i < n; i++) {
        if (i > 0) cout << ' ';
        cout << b[i];
    }
    cout << '\n';
    return 0;
}
