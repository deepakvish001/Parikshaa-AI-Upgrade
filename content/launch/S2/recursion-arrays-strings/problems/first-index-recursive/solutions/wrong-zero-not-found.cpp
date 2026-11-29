#include <bits/stdc++.h>
using namespace std;

// Wrong: when the search walks past the end it returns 0 instead of -1,
// so "not found" looks exactly like "found at index 0".
int firstIndex(const vector<long long>& a, int i, long long x) {
    if (i == (int)a.size()) return 0;
    if (a[i] == x) return i;
    return firstIndex(a, i + 1, x);
}

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    int q;
    cin >> q;
    while (q--) {
        long long x;
        cin >> x;
        cout << firstIndex(a, 0, x) << "\n";
    }
    return 0;
}
