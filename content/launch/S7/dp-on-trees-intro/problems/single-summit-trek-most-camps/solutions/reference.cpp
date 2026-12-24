#include <bits/stdc++.h>
using namespace std;

// parent[i] for i = 2..n, height[i] for i = 1..n.
int summitTrek(int n, const vector<int>& parent, const vector<int>& height) {
    vector<int> fall(n + 1, 0), hill(n + 1, 0);  // extra camps below
    int best = 1;
    for (int v = n; v >= 2; v--) {
        int p = parent[v];
        int down = height[v] < height[p] ? fall[v] + 1 : 0;
        int arm = height[v] > height[p] ? hill[v] + 1 : down;
        best = max({best, 1 + down + hill[p], 1 + arm + fall[p]});  // viz: join
        fall[p] = max(fall[p], down);
        hill[p] = max(hill[p], arm);
    }
    for (int v = 1; v <= n; v++) best = max(best, 1 + hill[v]);
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> height(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> height[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    cout << summitTrek(n, parent, height) << '\n';
    return 0;
}
