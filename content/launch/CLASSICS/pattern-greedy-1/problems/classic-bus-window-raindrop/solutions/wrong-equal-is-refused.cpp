#include <bits/stdc++.h>
using namespace std;

// m is the weight of the drop, drops holds the n other weights.
bool canSwallowAll(int m, int n, vector<int> drops) {
    sort(drops.begin(), drops.end());
    long long weight = m;
    for (int i = 0; i < n; i++) {
        if (drops[i] >= weight) return false;
        weight += drops[i];  // viz: grow
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n;
    cin >> m >> n;
    vector<int> drops(n);
    for (int i = 0; i < n; i++) cin >> drops[i];
    cout << (canSwallowAll(m, n, drops) ? "YES" : "NO") << '\n';
    return 0;
}
