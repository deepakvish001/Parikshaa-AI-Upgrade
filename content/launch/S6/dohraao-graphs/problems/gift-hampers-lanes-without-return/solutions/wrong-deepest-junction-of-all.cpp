#include <bits/stdc++.h>
using namespace std;

// parent[i] and length[i] describe the lane above junction i, for i = 2..n
long long shortestRide(int n, const vector<int>& parent, const vector<int>& length, const vector<int>& drops) {
    vector<char> need(n + 1, 0);
    vector<long long> depth(n + 1, 0);
    for (int i = 2; i <= n; i++) depth[i] = depth[parent[i]] + length[i];
    long long far = 0, lanes = 0;
    for (int x : drops) {
        need[x] = 1;
    }
    for (int i = 1; i <= n; i++) far = std::max(far, depth[i]);
    for (int i = n; i >= 2; i--) {
        if (need[i]) {
            need[parent[i]] = 1;
            lanes += length[i];  // viz: lane
        }
    }
    return 2 * lanes - far;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> parent(n + 1, 0), length(n + 1, 0), drops(k);
    for (int i = 2; i <= n; i++) cin >> parent[i] >> length[i];
    for (int& x : drops) cin >> x;
    cout << shortestRide(n, parent, length, drops) << '\n';
    return 0;
}
