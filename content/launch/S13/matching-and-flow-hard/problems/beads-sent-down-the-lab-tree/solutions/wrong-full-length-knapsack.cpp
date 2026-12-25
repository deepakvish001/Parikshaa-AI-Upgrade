#include <bits/stdc++.h>
using namespace std;

// The vectors use the indexes 1..n; boss[i] < i. Return the largest number of used beads.
long long mostBeads(int n, const vector<int>& boss, const vector<long long>& make,
                    const vector<long long>& need, const vector<long long>& lane) {
    vector<vector<long long>> rest(n + 1, vector<long long>(1, 0));
    for (int v = n; v >= 1; v--) {
        const vector<long long>& g = rest[v];
        int s = g.size();
        vector<long long> f(s + 1, LLONG_MAX);
        for (int k = 0; k < s; k++) f[k] = g[k] + need[v] + lane[v] * k;
        for (int k = 0; k < s; k++) f[k + 1] = min(f[k + 1], g[k] + make[v]);
        rest[v] = f;  // viz: lab
        if (v > 1) {
            vector<long long>& up = rest[boss[v]];
            size_t real = up.size() + f.size() - 1;
            up.resize(n + 1, LLONG_MAX / 4);
            f.resize(n + 1, LLONG_MAX / 4);
            vector<long long> out(2 * n + 1, LLONG_MAX / 4);
            for (size_t i = 0; i < up.size(); i++)
                for (size_t j = 0; j < f.size(); j++)
                    out[i + j] = min(out[i + j], up[i] + f[j]);
            out.resize(real);
            up.swap(out);
            vector<long long>().swap(rest[v]);
        }
    }
    return *min_element(rest[1].begin(), rest[1].end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> boss(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> boss[i];
    vector<long long> make(n + 1), need(n + 1), lane(n + 1);
    for (int i = 1; i <= n; i++) cin >> make[i];
    for (int i = 1; i <= n; i++) cin >> need[i];
    for (int i = 1; i <= n; i++) cin >> lane[i];
    cout << mostBeads(n, boss, make, need, lane) << '\n';
    return 0;
}
