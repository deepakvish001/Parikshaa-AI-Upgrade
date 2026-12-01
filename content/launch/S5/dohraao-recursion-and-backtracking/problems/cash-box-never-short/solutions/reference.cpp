#include <bits/stdc++.h>
using namespace std;

int n;
vector<int> vals, leftCopies, path, firstOrder;
long long countAll = 0;

void build(int balance) {
    if ((int)path.size() == n) {
        countAll++;  // viz: leaf
        if (firstOrder.empty()) firstOrder = path;
        return;
    }
    for (int j = 0; j < (int)vals.size(); j++) {
        if (leftCopies[j] == 0) continue;
        int v = vals[j];
        if (balance + v < 0) continue;  // viz: short
        leftCopies[j]--;
        path.push_back(v);  // viz: place
        build(balance + v);
        path.pop_back();
        leftCopies[j]++;
    }
}

// Group equal amounts: vals in increasing order, leftCopies[j] = copies of vals[j] not placed yet.
long long countOrders(const vector<int>& a, int c) {
    n = a.size();
    vals = a;
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());
    leftCopies.assign(vals.size(), 0);
    for (int v : a) leftCopies[lower_bound(vals.begin(), vals.end(), v) - vals.begin()]++;
    build(c);
    return countAll;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int c;
    cin >> n >> c;
    vector<int> a(n);
    for (auto& v : a) cin >> v;
    long long count = countOrders(a, c);
    cout << count << '\n';
    if (count > 0) {
        for (int i = 0; i < n; i++) cout << firstOrder[i] << (i + 1 < n ? ' ' : '\n');
    }
    return 0;
}
