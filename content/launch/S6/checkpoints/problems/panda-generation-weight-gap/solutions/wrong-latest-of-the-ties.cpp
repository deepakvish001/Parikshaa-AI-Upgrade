#include <bits/stdc++.h>
using namespace std;

// weight[i] and parent[i] belong to panda i (index 0 unused). Return {generation, gap}.
pair<int, int> widestGeneration(int n, const vector<int>& weight, const vector<int>& parent) {
    vector<int> gen(n + 1, 0), low{weight[1]}, high{weight[1]};
    gen[1] = 1;
    for (int i = 2; i <= n; i++) {
        int g = gen[parent[i]] + 1;
        gen[i] = g;
        if (g > (int)low.size()) {
            low.push_back(weight[i]);
            high.push_back(weight[i]);
        }
        low[g - 1] = std::min(low[g - 1], weight[i]);
        high[g - 1] = std::max(high[g - 1], weight[i]);  // viz: place
    }
    int best = 0;
    for (int g = 1; g < (int)low.size(); g++)
        if (high[g] - low[g] >= high[best] - low[best]) best = g;
    return {best + 1, high[best] - low[best]};
}

int main() {
    int n;
    cin >> n;
    vector<int> weight(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> weight[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    auto [g, gap] = widestGeneration(n, weight, parent);
    cout << g << ' ' << gap << '\n';
    return 0;
}
