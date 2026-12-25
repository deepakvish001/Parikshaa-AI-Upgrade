#include <bits/stdc++.h>
using namespace std;

long long branchCost(const vector<int>& a, const vector<int>& p, const vector<int>& d) {
    int n = a.size();
    vector<priority_queue<long long>> heaps(n);
    vector<long long> shift(n, 0);
    long long total = 0;
    for (int i = n - 1; i >= 0; i--) {
        long long own = a[i] - shift[i];
        heaps[i].push(own);
        heaps[i].push(own);
        long long top = heaps[i].top();  // viz: pop
        heaps[i].pop();
        total += top - own;
        shift[i] += d[i];
        if (i == 0) break;
        int f = p[i] - 1;
        if (heaps[f].size() < heaps[i].size()) {
            swap(heaps[f], heaps[i]);
            swap(shift[f], shift[i]);
        }
        while (!heaps[i].empty()) {
            heaps[f].push(heaps[i].top() + shift[i] - shift[f]);  // viz: merge
            heaps[i].pop();
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), p(n, 0), d(n, 0);
    for (int& v : a) cin >> v;
    for (int i = 1; i < n; i++) cin >> p[i] >> d[i];
    cout << branchCost(a, p, d) << '\n';
    return 0;
}
