#include <bits/stdc++.h>
using namespace std;

// Wrong: the counting is right, but when no value appears exactly k times it prints an empty
// line instead of NONE.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    int top = 0;
    for (int i = 0; i < n; i++) {
        cin >> a[i];
        if (a[i] > top) top = a[i];
    }
    vector<int> cnt(top + 1, 0);
    for (int x : a) cnt[x]++;
    bool first = true;
    for (int v = 0; v <= top; v++) {
        if (cnt[v] == k) {
            cout << (first ? "" : " ") << v;
            first = false;
        }
    }
    cout << '\n';
    return 0;
}
