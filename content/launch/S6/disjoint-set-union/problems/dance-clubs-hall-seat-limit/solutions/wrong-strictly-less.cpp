#include <bits/stdc++.h>
using namespace std;

int root(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

// requests[i] is {a, b}. Return the answers and the number of clubs.
pair<vector<string>, int> hallRequests(int n, int k, const vector<pair<int, int>>& requests) {
    vector<int> parent(n + 1), size_(n + 1, 1);
    iota(parent.begin(), parent.end(), 0);
    int clubs = n;
    vector<string> answers;
    for (auto [a, b] : requests) {
        int ra = root(parent, a), rb = root(parent, b);
        if (ra == rb) {
            answers.push_back("same");
        } else if (size_[ra] + size_[rb] >= k) {
            answers.push_back("full");
        } else {
            if (size_[ra] < size_[rb]) swap(ra, rb);
            parent[rb] = ra;
            size_[ra] += size_[rb];
            clubs--;
            answers.push_back("joined");
        }
        ra = root(parent, a);  // viz: request
    }
    return {answers, clubs};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, m;
    cin >> n >> k >> m;
    vector<pair<int, int>> requests(m);
    for (auto& r : requests) cin >> r.first >> r.second;
    auto [answers, clubs] = hallRequests(n, k, requests);
    for (const string& s : answers) cout << s << '\n';
    cout << clubs << '\n';
    return 0;
}
