#include <bits/stdc++.h>
using namespace std;

long long bigFalls(const vector<int>& a, int d) {
    const int size = 1000001;
    vector<int> tree(size + 1, 0);
    long long total = 0;
    for (int seen = 0; seen < (int)a.size(); seen++) {
        int small = 0;
        for (int x = min(a[seen] + d + 1, size); x > 0; x &= x - 1) small += tree[x];
        total += seen - small;  // viz: day
        for (int x = a[seen] + 1; x <= size; x += x & -x) tree[x]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << bigFalls(a, d) << '\n';
    return 0;
}
