#include <bits/stdc++.h>
using namespace std;

// parent[i], km[i], mud[i] describe the road of village i = 2..n.
long long longestRoute(int n, const vector<int>& parent, const vector<int>& km, const vector<int>& mud) {
    vector<long long> anyFirst(n + 1, 0), tarFirst(n + 1, 0);
    long long best = 0;
    for (int i = n; i >= 2; i--) {
        int p = parent[i];
        long long branch = km[i] + (mud[i] ? tarFirst[i] : anyFirst[i]);
        long long partner = mud[i] ? tarFirst[p] : anyFirst[p];
        best = max(best, branch + partner);  // viz: join
        anyFirst[p] = max(anyFirst[p], branch);
        if (!mud[i]) tarFirst[p] = max(tarFirst[p], branch);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0), km(n + 1, 0), mud(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i] >> km[i] >> mud[i];
    cout << longestRoute(n, parent, km, mud) << '\n';
    return 0;
}
