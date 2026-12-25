#include <bits/stdc++.h>
using namespace std;

const long long P = 998244353;

long long inverseOf(long long value) {
    long long result = 1, e = P - 2;
    while (e > 0) {
        if (e & 1) result = result * value % P;
        value = value * value % P;
        e >>= 1;
    }
    return result;
}

// Passage i joins a[i] and b[i]; x[v] and y[v] are percents for aisle v (index 0 unused). Return the answer mod P.
long long libraryMinutes(int n, const vector<int>& a, const vector<int>& b, const vector<int>& x, const vector<int>& y) {
    vector<vector<int>> near(n + 1);
    for (size_t i = 0; i < a.size(); i++) {
        near[a[i]].push_back(b[i]);
        near[b[i]].push_back(a[i]);
    }
    vector<int> parent(n + 1, 0), order = {1};
    for (size_t i = 0; i < order.size(); i++) {
        int v = order[i];
        for (int u : near[v])
            if (u != parent[v]) {
                parent[u] = v;
                order.push_back(u);
            }
    }
    long long hundred = inverseOf(100);
    vector<long long> keep(n + 1, 0), konst(n + 1, 0), home(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i];
        long long degree = near[v].size();
        long long stay = (100 - x[v] - y[v]) * hundred % P;
        long long step = degree ? stay * inverseOf(degree) % P : 0;
        long long left = degree ? 1 : (1 - stay + P) % P;
        long long extra = 1, back = y[v] * hundred % P;
        for (int u : near[v])
            if (u != parent[v]) {
                left = (left - step * keep[u] % P + P) % P;
                extra = (extra + step * konst[u]) % P;
                back = (back + step * home[u]) % P;
            }
        if (v == 1) {
            left = (left - back + P) % P;
            back = 0;
        }
        long long solve = inverseOf(left);
        keep[v] = step * solve % P;
        konst[v] = extra * solve % P;
        home[v] = back * solve % P;  // viz: aisle
    }
    return konst[1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n - 1), b(n - 1), x(n + 1, 0), y(n + 1, 0);
    for (int i = 0; i < n - 1; i++) cin >> a[i] >> b[i];
    for (int v = 1; v <= n; v++) cin >> x[v] >> y[v];
    cout << libraryMinutes(n, a, b, x, y) << '\n';
    return 0;
}
