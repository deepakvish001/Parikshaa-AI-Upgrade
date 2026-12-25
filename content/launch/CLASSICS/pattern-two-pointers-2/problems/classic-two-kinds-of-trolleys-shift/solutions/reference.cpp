#include <bits/stdc++.h>
using namespace std;

bool canShift(const string& before, const string& after) {
    int n = before.size(), i = 0, j = 0;
    while (true) {
        while (i < n && before[i] == '_') i++;
        while (j < n && after[j] == '_') j++;
        if (i == n || j == n) return i == n && j == n;
        char kind = before[i];
        if (kind != after[j] || (kind == 'L' && i < j) || (kind == 'R' && i > j)) return false;
        i++, j++;  // viz: match
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        string before, after;
        cin >> before >> after;
        cout << (canShift(before, after) ? "YES" : "NO") << '\n';
    }
    return 0;
}
