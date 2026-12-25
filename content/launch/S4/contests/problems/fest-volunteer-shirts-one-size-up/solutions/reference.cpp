#include <bits/stdc++.h>
using namespace std;

// a[i] volunteers and b[i] shirts of size i + 1. Return the most who get a shirt.
long long mostDressed(int k, const vector<int>& a, const vector<int>& b) {
    long long total = 0;
    int waiting = 0;
    for (int i = 0; i < k; i++) {
        int older = std::min(waiting, b[i]);
        int own = std::min(a[i], b[i] - older);
        total += older + own;
        waiting = a[i] - own;  // viz: size
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<int> a(k), b(k);
    for (int i = 0; i < k; i++) cin >> a[i];
    for (int i = 0; i < k; i++) cin >> b[i];
    cout << mostDressed(k, a, b) << '\n';
    return 0;
}
