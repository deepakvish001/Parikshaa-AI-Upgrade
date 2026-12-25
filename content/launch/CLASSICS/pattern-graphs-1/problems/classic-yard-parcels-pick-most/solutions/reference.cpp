#include <bits/stdc++.h>
using namespace std;

int findNode(vector<int>& parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

// parcel i lies on row r[i], column c[i]. Return how many parcels can be picked up.
int mostRemovable(const vector<int>& r, const vector<int>& c) {
    map<int, int> rowId, colId;
    vector<int> parent;
    int joins = 0;
    for (size_t i = 0; i < r.size(); i++) {
        if (!rowId.count(r[i])) {
            rowId[r[i]] = (int)parent.size();
            parent.push_back((int)parent.size());
        }
        if (!colId.count(c[i])) {
            colId[c[i]] = (int)parent.size();
            parent.push_back((int)parent.size());
        }
        int a = findNode(parent, rowId[r[i]]), b = findNode(parent, colId[c[i]]);
        if (a != b) {
            parent[a] = b;  // viz: join
            joins++;
        }
    }
    int groups = (int)parent.size() - joins;
    return (int)r.size() - groups;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> r(n), c(n);
    for (int i = 0; i < n; i++) cin >> r[i] >> c[i];
    cout << mostRemovable(r, c) << '\n';
    return 0;
}
