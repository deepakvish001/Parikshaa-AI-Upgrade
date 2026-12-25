#include <bits/stdc++.h>
using namespace std;

long long bestTotal(const vector<int>& values, const vector<int>& labels, int m, int c) {
    vector<pair<int, int>> books;
    for (size_t i = 0; i < values.size(); i++) books.push_back({values[i], labels[i]});
    sort(books.rbegin(), books.rend());
    map<int, int> used;
    long long total = 0;
    int picked = 0;
    for (const auto& book : books) {
        if (used[book.second] < c) {  // viz: look
            used[book.second]++;
            total += book.first;
            if (++picked == m) break;
        }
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
