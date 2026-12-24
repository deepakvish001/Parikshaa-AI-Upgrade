#include <bits/stdc++.h>
using namespace std;

struct Groups {
    vector<int> parent, size_;
    Groups(int n) : parent(n + 1), size_(n + 1, 1) { iota(parent.begin(), parent.end(), 0); }
    int root(int x) {
        while (parent[x] != x) x = parent[x] = parent[parent[x]];
        return x;
    }
    void unite(int a, int b) {
        a = root(a);
        b = root(b);
        if (a == b) return;
        if (size_[a] < size_[b]) swap(a, b);
        parent[b] = a;
        size_[a] += size_[b];
    }
};

// cut holds 1-based cable numbers. Return the cut off count after each cut.
vector<int> cutOff(int n, const vector<int>& u, const vector<int>& v, const vector<int>& cut) {
    Groups g(n);
    vector<bool> gone(u.size(), false);
    for (int c : cut) gone[c - 1] = true;
    for (size_t i = 0; i < u.size(); i++)
        if (!gone[i]) g.unite(u[i], v[i]);
    vector<int> answer(cut.size());
    for (int k = (int)cut.size() - 1; k >= 0; k--) {
        answer[k] = n - g.size_[g.root(1)];  // viz: back
        int c = cut[k] - 1;
        g.unite(u[c], v[c]);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> u(m), v(m), cut(q);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    for (int& c : cut) cin >> c;
    for (int x : cutOff(n, u, v, cut)) cout << x << '\n';
    return 0;
}
