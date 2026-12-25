#include <bits/stdc++.h>
using namespace std;

int root(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

// notices[i] is {a, b}. Return the number of pairs after each notice.
vector<long long> pairCounts(int n, const vector<pair<int, int>>& notices) {
    vector<int> parent(n + 1);
    vector<long long> size_(n + 1, 1);
    iota(parent.begin(), parent.end(), 0);
    long long pairs = 0;
    vector<long long> answers;
    for (auto [a, b] : notices) {
        int ra = root(parent, a), rb = root(parent, b);
        if (ra != rb) {
            if (size_[ra] < size_[rb]) swap(ra, rb);
            pairs += size_[ra] * size_[rb];
            parent[rb] = ra;
            size_[ra] += size_[rb];
        }
        answers.push_back(pairs);  // viz: merge
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> notices(m);
    for (auto& c : notices) cin >> c.first >> c.second;
    for (long long x : pairCounts(n, notices)) cout << x << '\n';
    return 0;
}
