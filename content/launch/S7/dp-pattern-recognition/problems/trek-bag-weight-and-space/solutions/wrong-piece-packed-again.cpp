#include <bits/stdc++.h>
using namespace std;

int bestComfort(const vector<array<int, 3>>& gear, int W, int V) {
    vector<vector<int>> best(W + 1, vector<int>(V + 1, 0));
    for (auto& [kg, litres, comfort] : gear) {
        for (int w = kg; w <= W; w++)
            for (int v = litres; v <= V; v++)
                best[w][v] = max(best[w][v], best[w - kg][v - litres] + comfort);
        int top = best[W][V];  // viz: piece
    }
    return best[W][V];
}

int main() {
    int n, W, V;
    cin >> n >> W >> V;
    vector<array<int, 3>> gear(n);
    for (auto& g : gear) cin >> g[0] >> g[1] >> g[2];
    cout << bestComfort(gear, W, V) << '\n';
    return 0;
}
