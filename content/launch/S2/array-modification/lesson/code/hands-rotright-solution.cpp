#include <bits/stdc++.h>
using namespace std;

// Return a new vector: a rotated right by k. Reduce k % n first.
vector<int> rotateRight(const vector<int>& a, long long k) {
    int n = a.size();
    int r = k % n;
    vector<int> b(n);
    for (int i = 0; i < n; i++) b[(i + r) % n] = a[i];
    return b;
}

int main() {
    int n;
    long long k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> b = rotateRight(a, k);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << b[i];
    cout << '\n';
    return 0;
}
