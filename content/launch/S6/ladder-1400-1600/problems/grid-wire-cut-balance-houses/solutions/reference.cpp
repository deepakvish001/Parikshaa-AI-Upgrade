#include <bits/stdc++.h>
using namespace std;

// h[1..n] houses, parent[2..n]. Return {pole, difference}.
pair<int, long long> bestCut(int n, const vector<int>& h, const vector<int>& parent) {
    vector<long long> below(h.begin(), h.end());
    for (int i = n; i >= 2; i--) below[parent[i]] += below[i];
    long long total = below[1];
    int pole = 2;
    long long diff = llabs(total - 2 * below[2]);
    for (int i = 2; i <= n; i++) {
        long long d = llabs(total - 2 * below[i]);  // viz: wire
        if (d < diff) { pole = i; diff = d; }
    }
    return {pole, diff};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> h[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    auto [pole, diff] = bestCut(n, h, parent);
    cout << pole << ' ' << diff << '\n';
    return 0;
}
