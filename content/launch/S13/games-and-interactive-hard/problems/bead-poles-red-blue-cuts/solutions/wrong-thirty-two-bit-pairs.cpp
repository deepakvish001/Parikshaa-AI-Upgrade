#include <bits/stdc++.h>
using namespace std;

// parent[i], colour[i] ('R' or 'B') for i = 1..n. Return the three counts.
array<long long, 3> polePairs(int n, const vector<int>& parent, const string& colour) {
    vector<int> blue(1, 0), red(1, 0), above(1, 0), node(n + 1, 0);
    vector<char> side(1, ' ');
    vector<long long> same(1, 0);
    for (int i = 1; i <= n; i++) {
        int p = node[parent[i]];
        int child = colour[i] == 'R' ? red[p] : blue[p];
        if (child == 0) {
            child = above.size();
            if (colour[i] == 'R') red[p] = child;
            else blue[p] = child;
            above.push_back(p);
            side.push_back(colour[i]);
            blue.push_back(0);
            red.push_back(0);
            same.push_back(0);
        }
        node[i] = child;
        same[child]++;
    }
    int nodes = above.size();
    vector<long long> inside = same, start(nodes, 0), before(nodes, 0), lower(nodes, 0);
    for (int v = nodes - 1; v > 0; v--) inside[above[v]] += inside[v];
    for (int v = 0; v < nodes; v++) {
        int p = above[v];
        if (v > 0) start[v] = side[v] == 'R' ? before[p] + same[p] : start[p];
        before[v] = start[v] + (blue[v] ? inside[blue[v]] : 0);
    }
    vector<int> twin(nodes, 0);
    int rani = 0, equal = 0;
    for (int v = 1; v < nodes; v++) {
        int q = twin[above[v]];
        int want = q < 0 ? 0 : side[v] == 'R' ? blue[q] : red[q];
        twin[v] = want > 0 ? want : -1;
        if (want > 0) lower[v] = before[want];
        else if (q < 0) lower[v] = lower[above[v]];
        else lower[v] = side[v] == 'R' ? before[q] : before[q] + same[q];
        long long opposite = want > 0 ? same[want] : 0;
        equal += same[v] * opposite;
        rani += same[v] * (n - lower[v] - opposite);  // viz: add
    }
    if (red[0]) rani -= inside[red[0]];  // a design is not a pair with itself
    rani /= 2;
    equal /= 2;
    return {rani, equal, (long long)n * (n - 1) / 2 - (long long)rani - equal};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> parent[i];
    string colour;
    cin >> colour;
    auto [rani, equal, bittu] = polePairs(n, parent, " " + colour);
    cout << rani << ' ' << equal << ' ' << bittu << '\n';
    return 0;
}
