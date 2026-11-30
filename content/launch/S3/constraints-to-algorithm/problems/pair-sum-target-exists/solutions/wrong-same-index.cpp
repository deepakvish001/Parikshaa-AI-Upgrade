#include <bits/stdc++.h>
using namespace std;

// Bug: marks every value first, then asks "is T - a[i] anywhere?". When a[i] = T / 2 appears once,
// it finds a[i] itself and pairs it with itself, so it says YES for i = j.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, target;
    cin >> n >> target;
    vector<int> a(n);
    vector<char> seen(1000001, 0);
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        seen[a[i]] = 1;
    }
    bool found = false;
    for (int i = 0; i < n; i++) {
        int need = target - a[i];
        if (need >= 0 && need <= 1000000 && seen[need]) found = true;
    }
    cout << (found ? "YES" : "NO") << '\n';
    return 0;
}
