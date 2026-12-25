#include <bits/stdc++.h>
using namespace std;

// parent[v] for v = 2..n, h[v] for v = 1..n. Return the n counts for villages 1..n.
vector<int> seenFlags(int n, const vector<int>& parent, const vector<int>& h) {
    vector<vector<int>> kids(n + 1);
    for (int v = 2; v <= n; v++) kids[parent[v]].push_back(v);
    vector<int> value(n + 1, 1), path(n + 1, 0), place(n + 1), hidden(n + 1), before(n + 1), order, todo{1};
    int length = 0;
    while (!todo.empty()) {
        int v = todo.back();
        todo.pop_back();
        if (v < 0) {
            path[place[-v]] = hidden[-v];
            length = before[-v];
            continue;
        }
        order.push_back(v);
        int low = 0, high = length;
        while (low < high) {
            int mid = (low + high) / 2;
            if (h[path[mid]] >= h[v]) low = mid + 1;
            else high = mid;
        }
        if (low) {
            value[path[low - 1]] -= 1;  // viz: block
        }
        place[v] = low;
        hidden[v] = path[low];
        before[v] = length;
        path[low] = v;
        length = low + 1;
        todo.push_back(-v);
        for (int c : kids[v]) todo.push_back(c);
    }
    for (int i = n - 1; i > 0; i--) {
        value[parent[order[i]]] += value[order[i]];  // viz: sum
    }
    return vector<int>(value.begin() + 1, value.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0), h(n + 1, 0);
    for (int v = 2; v <= n; v++) cin >> parent[v];
    for (int v = 1; v <= n; v++) cin >> h[v];
    for (int a : seenFlags(n, parent, h)) cout << a << ' ';
    cout << '\n';
}
