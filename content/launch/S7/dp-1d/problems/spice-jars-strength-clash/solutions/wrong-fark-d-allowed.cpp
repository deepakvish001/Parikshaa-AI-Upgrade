#include <bits/stdc++.h>
using namespace std;

long long strongestBlend(const vector<int>& s, int d) {
    int top = *max_element(s.begin(), s.end());
    vector<long long> total(top + 1, 0), best(top + 1, 0);
    for (int x : s) total[x] += x;
    for (int v = 1; v <= top; v++) {
        long long before = d > 0 ? (v - d > 0 ? best[v - d] : 0) : best[v - 1];
        best[v] = max(best[v - 1], total[v] + before);  // viz: value
    }
    return best[top];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> s(n);
    for (int& x : s) cin >> x;
    cout << strongestBlend(s, d) << '\n';
    return 0;
}
