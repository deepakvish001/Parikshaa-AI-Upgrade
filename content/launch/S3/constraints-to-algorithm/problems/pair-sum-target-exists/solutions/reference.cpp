#include <bits/stdc++.h>
using namespace std;

const int MAX_V = 1000000;

// seen[v] = 1 once v has appeared to the left of the current position.
bool hasPair(const vector<int>& a, int target) {
    vector<char> seen(MAX_V + 1, 0);
    for (int x : a) {
        int need = target - x;                    // viz: need
        if (need >= 0 && need <= MAX_V && seen[need]) {
            return true;                          // viz: found
        }
        seen[x] = 1;                              // viz: mark
    }
    return false;                                 // viz: none
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, target;
    cin >> n >> target;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << (hasPair(a, target) ? "YES" : "NO") << '\n';
    return 0;
}
