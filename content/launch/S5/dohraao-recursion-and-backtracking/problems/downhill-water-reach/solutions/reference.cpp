#include <bits/stdc++.h>
using namespace std;

int n;
vector<int> start, kids;  // the children of v are kids[start[v] .. start[v + 1] - 1]
vector<long long> reach;

// Number of tanks that water poured into tank v reaches, going only downhill (to bigger numbers).
// The pipe tree can be 10^5 tanks deep. The frame is kept small (two ints and two numbers, no
// iterators), so 10^5 frames fit in the usual 8 MB stack, even without optimisation.
long long reachOf(int v) {
    long long r = 1;
    for (int i = start[v]; i < start[v + 1]; i++) {
        int c = kids[i];
        long long sub = reachOf(c);  // every tank needs its own reach, uphill or not
        if (c > v) {
            r += sub;  // viz: add
        }
    }
    reach[v] = r;  // viz: done
    return r;
}

pair<long long, long long> waterReach(const vector<int>& parent) {
    start.assign(n + 2, 0);
    int root = 0;
    for (int v = 1; v <= n; v++) {
        if (parent[v] == 0) root = v;
        else start[parent[v] + 1]++;
    }
    for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
    kids.assign(max(n - 1, 0), 0);
    vector<int> pos(start.begin(), start.end());
    for (int v = 1; v <= n; v++)
        if (parent[v] != 0) kids[pos[parent[v]]++] = v;
    reach.assign(n + 1, 0);
    reachOf(root);
    long long best = 0, total = 0;
    for (int v = 1; v <= n; v++) {
        best = max(best, reach[v]);
        total += reach[v];
    }
    return {best, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n;
    vector<int> parent(n + 1, 0);
    for (int v = 1; v <= n; v++) cin >> parent[v];
    auto [best, total] = waterReach(parent);
    cout << best << ' ' << total << '\n';
    return 0;
}
