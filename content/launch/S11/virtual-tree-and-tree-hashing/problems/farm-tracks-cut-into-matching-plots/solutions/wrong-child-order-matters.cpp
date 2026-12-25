#include <bits/stdc++.h>
using namespace std;

static unsigned long long mix(unsigned long long x) {
    x += 0x9E3779B97F4A7C15ULL;
    x = (x ^ (x >> 30)) * 0xBF58476D1CE4E5B9ULL;
    x = (x ^ (x >> 27)) * 0x94D049BB133111EBULL;
    return x ^ (x >> 31);
}

vector<int> plotCounts(int n, const vector<int>& parent) {
    vector<int> size(n + 1, 1), good;
    for (int v = n; v > 1; v--) size[parent[v]] += size[v];
    for (int s = n; s >= 1; s--) {
        if (n % s) continue;
        vector<int> gates;
        for (int v = 1; v <= n; v++) if (size[v] % s == 0) gates.push_back(v);  // viz: cut
        if ((int)gates.size() != n / s) continue;
        vector<unsigned long long> code(n + 1, 1);
        for (int v = n; v > 1; v--)
            if (size[v] % s) {
                int p = parent[v];
                code[p] = code[p] * 1000003ULL + mix(code[v]);
            }
        bool same = true;
        for (int v : gates)
            if (code[v] != code[1]) same = false;
        if (same) good.push_back(n / s);
    }
    return good;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    vector<int> good = plotCounts(n, parent);
    cout << good.size() << '\n';
    for (size_t i = 0; i < good.size(); i++) cout << (i ? " " : "") << good[i];
    cout << '\n';
    return 0;
}
