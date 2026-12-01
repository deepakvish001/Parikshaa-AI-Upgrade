#include <bits/stdc++.h>
using namespace std;

// Mistake: counts the ids that both children have (a set intersection). An id that both have
// 3 times gives 3 pages, but this counts it as 1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    unordered_set<long long> riya, both;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        riya.insert(x);
    }
    for (int j = 0; j < m; j++) {
        long long y;
        cin >> y;
        if (riya.count(y)) both.insert(y);
    }
    cout << both.size() << "\n";
    return 0;
}
