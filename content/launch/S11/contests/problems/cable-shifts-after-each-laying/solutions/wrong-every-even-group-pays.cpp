#include <bits/stdc++.h>
using namespace std;

static int rootOf(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

vector<int> shiftGaps(int n, const vector<pair<int, int>>& cables) {
    vector<int> parent(n + 1), degree(n + 1, 0), odd(n + 1, 0), parity(n + 1, 0);
    for (int i = 0; i <= n; i++) parent[i] = i;
    int oddBoxes = 0, stuck = 0;
    vector<int> answers;
    for (auto [u, v] : cables) {
        int a = rootOf(parent, u), b = rootOf(parent, v);
        if (!odd[a] && rootOf(parent, a) == a && degree[a]) stuck--;
        if (a != b) {
            if (!odd[b] && degree[b]) stuck--;
            parent[b] = a;
            odd[a] += odd[b];
            parity[a] ^= parity[b];
        }
        for (int box : {u, v}) {
            int change = ++degree[box] % 2 ? 1 : -1;
            odd[a] += change;
            oddBoxes += change;
        }
        parity[a] ^= 1;
        if (!odd[a]) stuck++;
        answers.push_back(oddBoxes + 2 * stuck);  // viz: cable
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> cables(m);
    for (auto& [u, v] : cables) cin >> u >> v;
    for (int x : shiftGaps(n, cables)) cout << x << ' ';
    cout << '\n';
    return 0;
}
