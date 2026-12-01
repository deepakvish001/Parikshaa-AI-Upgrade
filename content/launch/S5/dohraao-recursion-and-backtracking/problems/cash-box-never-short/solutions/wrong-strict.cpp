#include <bits/stdc++.h>
using namespace std;

// Wrong: it treats a balance of exactly 0 as short (balance + v <= 0), but an empty box is allowed.
int n;
vector<int> vals, leftCopies, path, firstOrder;
long long countAll = 0;

void build(int balance) {
    if ((int)path.size() == n) {
        countAll++;
        if (firstOrder.empty()) firstOrder = path;
        return;
    }
    for (int j = 0; j < (int)vals.size(); j++) {
        if (leftCopies[j] == 0) continue;
        int v = vals[j];
        if (balance + v <= 0) continue;
        leftCopies[j]--;
        path.push_back(v);
        build(balance + v);
        path.pop_back();
        leftCopies[j]++;
    }
}

int main() {
    int c;
    cin >> n >> c;
    vector<int> a(n);
    for (auto& v : a) cin >> v;
    vals = a;
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());
    leftCopies.assign(vals.size(), 0);
    for (int v : a) leftCopies[lower_bound(vals.begin(), vals.end(), v) - vals.begin()]++;
    build(c);
    cout << countAll << '\n';
    if (countAll > 0)
        for (int i = 0; i < n; i++) cout << firstOrder[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
