#include <bits/stdc++.h>
using namespace std;

int root(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

// entries[i] is {t, a, b}. Return one number for each entry with t = 3.
vector<long long> fundLedger(int n, const vector<array<int, 3>>& entries) {
    vector<int> parent(n + 1), size_(n + 1, 1);
    iota(parent.begin(), parent.end(), 0);
    vector<long long> box(n + 1, 0), answers;
    for (auto [t, a, b] : entries) {
        int ra = root(parent, a);
        if (t == 1) {
            int rb = root(parent, b);
            if (ra != rb) {
                if (size_[ra] < size_[rb]) swap(ra, rb);
                parent[rb] = ra;
                size_[ra] += size_[rb];
                box[ra] += box[rb];
            }
        } else if (t == 2) {
            box[ra] += b;
        } else if (box[ra] >= b) {
            box[ra] -= b;
            answers.push_back(box[ra]);
        } else {
            answers.push_back(-1);
        }
        ra = root(parent, a);  // viz: entry
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 3>> entries(q);
    for (auto& e : entries) cin >> e[0] >> e[1] >> e[2];
    for (long long x : fundLedger(n, entries)) cout << x << '\n';
    return 0;
}
