#include <bits/stdc++.h>
using namespace std;

// Wrong: when it finds the repeated song at index i, it returns i + 1, so the repeated
// song itself is counted inside the prefix.
int longestDistinctPrefix(const vector<int>& a) {
    int top = 0;
    for (int x : a)
        if (x > top) top = x;
    vector<int> seen(top + 1, 0);
    int n = a.size();
    for (int i = 0; i < n; i++) {
        if (seen[a[i]] == 1) return i + 1;
        seen[a[i]] = 1;
    }
    return n;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << longestDistinctPrefix(a) << '\n';
    return 0;
}
