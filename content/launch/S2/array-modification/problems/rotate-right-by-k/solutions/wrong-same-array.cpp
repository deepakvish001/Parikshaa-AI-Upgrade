#include <bits/stdc++.h>
using namespace std;

// Wrong: copies a into b and then moves the songs inside b itself. b[(i + k) % n] = b[i]
// overwrites a song that has not been moved yet, so the same song is copied again and again.
vector<int> rotateRight(const vector<int>& a, int k) {
    int n = a.size();
    vector<int> b = a;
    k = k % n;
    for (int i = 0; i < n; i++) {
        b[(i + k) % n] = b[i];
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
    vector<int> b = rotateRight(a, k);
    for (int i = 0; i < n; i++) {
        if (i > 0) cout << ' ';
        cout << b[i];
    }
    cout << '\n';
    return 0;
}
