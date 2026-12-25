#include <bits/stdc++.h>
using namespace std;

long long bestTotal(const vector<int>& values, const vector<int>& labels, int m, int c) {
    vector<pair<int, int>> books;
    for (size_t i = 0; i < values.size(); i++) books.push_back({values[i], labels[i]});
    map<int, int> used;
    long long total = 0;
    vector<char> taken(books.size(), 0);
    for (int picked = 0; picked < m; picked++) {
        int best = -1;
        for (size_t i = 0; i < books.size(); i++) {
            if (taken[i] || (best >= 0 && books[i].first <= books[best].first)) continue;
            if (used[books[i].second] < c) best = (int)i;
        }
        if (best < 0) break;
        taken[best] = 1;
        used[books[best].second]++;
        total += books[best].first;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, c;
    cin >> n >> m >> c;
    vector<int> values(n), labels(n);
    for (int& v : values) cin >> v;
    for (int& l : labels) cin >> l;
    cout << bestTotal(values, labels, m, c) << '\n';
    return 0;
}
