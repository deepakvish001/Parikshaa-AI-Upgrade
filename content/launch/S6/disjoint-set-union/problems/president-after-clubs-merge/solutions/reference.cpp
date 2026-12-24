#include <bits/stdc++.h>
using namespace std;

int root(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

// news[i] is {1, a, b}, {2, x, 0} or {3, x, 0}. Return the answer of each type 2.
vector<int> presidents(int n, const vector<array<int, 3>>& news) {
    vector<int> parent(n + 1), size_(n + 1, 1), boss(n + 1);
    iota(parent.begin(), parent.end(), 0);
    iota(boss.begin(), boss.end(), 0);
    vector<int> answers;
    for (auto [t, a, b] : news) {
        int ra = root(parent, a);
        if (t == 1) {
            int rb = root(parent, b);
            if (ra != rb) {
                if (size_[rb] > size_[ra] || (size_[rb] == size_[ra] && boss[rb] < boss[ra])) swap(ra, rb);
                parent[rb] = ra;
                size_[ra] += size_[rb];
            }
        } else if (t == 2) {
            answers.push_back(boss[ra]);
        } else {
            boss[ra] = a;
        }
        ra = root(parent, a);  // viz: news
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 3>> news(q);
    for (auto& e : news) {
        cin >> e[0] >> e[1];
        e[2] = 0;
        if (e[0] == 1) cin >> e[2];
    }
    for (int x : presidents(n, news)) cout << x << '\n';
    return 0;
}
