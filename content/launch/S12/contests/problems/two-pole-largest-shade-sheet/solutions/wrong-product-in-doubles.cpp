#include <bits/stdc++.h>
using namespace std;

static void solve(const vector<long long>& x, const vector<long long>& h, const vector<int>& L, const vector<int>& R, int a, int b, int c, int d, long long& best) {
    if (a > b) return;
    int mid = (a + b) / 2, i = L[mid], pick = c;
    long long top = LLONG_MIN;
    for (int k = c; k <= d; k++) {
        int j = R[k];
        long long value = (h[i] + h[j]) * (x[j] - x[i]);  // viz: try
        if (value > top) { top = value; pick = k; }
    }
    best = max(best, top);
    solve(x, h, L, R, a, mid - 1, c, pick, best);
    solve(x, h, L, R, mid + 1, b, pick, d, best);
}

long long bestSheet(const vector<long long>& x, const vector<long long>& h) {
    int n = x.size();
    vector<int> L{0}, R{n - 1};
    for (int i = 1; i < n; i++) if (h[i] > h[L.back()]) L.push_back(i);
    for (int j = n - 2; j >= 0; j--) if (h[j] > h[R.back()]) R.push_back(j);
    reverse(R.begin(), R.end());
    long long best = 0;
    solve(x, h, L, R, 0, (int)L.size() - 1, 0, (int)R.size() - 1, best);
    double rounded = (double)best;
    return (long long)rounded;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n), h(n);
    for (auto& v : x) cin >> v;
    for (auto& v : h) cin >> v;
    cout << bestSheet(x, h) << '\n';
    return 0;
}
