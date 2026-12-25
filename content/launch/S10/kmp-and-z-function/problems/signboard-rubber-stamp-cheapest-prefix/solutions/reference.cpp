#include <bits/stdc++.h>
using namespace std;

// Return {smallest cost, stamp length}; length 0 means everything is painted.
pair<long long, int> cheapestStamp(const string& s, int a, int b) {
    int n = s.size();
    vector<int> z(n, 0);
    for (int i = 1, left = 0, right = 0; i < n; i++) {
        int k = i < right ? min(right - i, z[i - left]) : 0;
        while (i + k < n && s[k] == s[i + k]) k++;
        z[i] = k;
        if (i + k > right) left = i, right = i + k;
    }
    z[0] = n;
    vector<vector<int>> leaving(n + 1);
    for (int i = 0; i < n; i++) leaving[z[i]].push_back(i);
    vector<int> before(n + 1), after(n + 1), gaps(n + 1, 0);
    for (int i = 0; i <= n; i++) before[i] = i - 1, after[i] = i + 1;
    gaps[1] = n;
    long long wide = n, width = n;
    long long best = (long long)n * b;
    int length = 0;
    for (int size = 1; size <= n; size++) {
        wide -= gaps[size];
        width -= (long long)gaps[size] * size;
        for (int i : leaving[size - 1]) {
            int p = before[i], q = after[i];
            int changed[3] = {i - p, q - i, q - p};
            for (int x = 0; x < 3; x++) {
                int gap = changed[x], sign = x == 2 ? 1 : -1;
                gaps[gap] += sign;
                if (gap > size) wide += sign, width += sign * gap;
            }
            after[p] = q;
            before[q] = p;
        }
        long long cost = (long long)a * size + b * (width - wide * size);  // viz: size
        if (cost < best) best = cost, length = size;
    }
    return {best, length};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, a, b;
    string s;
    cin >> n >> a >> b >> s;
    auto [best, length] = cheapestStamp(s, a, b);
    cout << best << ' ' << length << '\n';
    return 0;
}
