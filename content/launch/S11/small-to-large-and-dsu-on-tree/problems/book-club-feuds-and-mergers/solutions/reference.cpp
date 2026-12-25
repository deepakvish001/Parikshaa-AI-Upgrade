#include <bits/stdc++.h>
using namespace std;

// event i is (t[i], a[i], b[i]). Return one character, Y or N, for each event.
string answerEvents(int n, const vector<int>& t, const vector<int>& a, const vector<int>& b) {
    vector<int> parent(n + 1), weight(n + 1, 0);
    iota(parent.begin(), parent.end(), 0);
    vector<unordered_set<int>> enemies(n + 1);
    auto root = [&](int v) {
        while (parent[v] != v) v = parent[v] = parent[parent[v]];
        return v;
    };
    string out;
    for (size_t i = 0; i < t.size(); i++) {
        int x = root(a[i]), y = root(b[i]);
        if (t[i] == 1) {
            if (x == y) {
                out += 'N';
                continue;
            }
            enemies[x].insert(y);
            enemies[y].insert(x);  // viz: feud
            weight[x]++;
            weight[y]++;
            out += 'Y';
        } else if (x == y) {
            out += 'Y';
        } else if (enemies[x].count(y)) {
            out += 'N';  // viz: refuse
        } else {
            if (weight[x] < weight[y]) swap(x, y);
            parent[y] = x;  // viz: merge
            weight[x] += weight[y];
            for (int other : enemies[y]) {
                enemies[other].erase(y);
                enemies[other].insert(x);
                enemies[x].insert(other);
            }
            unordered_set<int>().swap(enemies[y]);
            out += 'Y';
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> t(q), a(q), b(q);
    for (int i = 0; i < q; i++) cin >> t[i] >> a[i] >> b[i];
    cout << answerEvents(n, t, a, b) << '\n';
    return 0;
}
