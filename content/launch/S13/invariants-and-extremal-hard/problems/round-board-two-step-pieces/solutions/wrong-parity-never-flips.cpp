#include <bits/stdc++.h>
using namespace std;

// s and t have the letters 0 and 1. Return the fewest slides, or -1.
long long fewestSlides(const string& s, const string& t) {
    if (s == t) return 0;
    int n = s.size();
    vector<int> p, q;
    for (int i = 0; i < n; i++) {
        if (s[i] == '1') p.push_back(i);
        if (t[i] == '1') q.push_back(i);
    }
    int m = p.size();
    if (m != (int)q.size()) return -1;
    bool free_ = false;
    for (int k = 0; k < m; k++) {
        int gap = k + 1 < m ? p[k + 1] - p[k] : p[0] + n - p[k];
        if (gap >= 3) free_ = true;
    }
    if (!free_) return -1;
    // piece k goes to goal k + r, where goal j + m is goal j one round later
    auto goal = [&](long long j) {
        long long round = j >= 0 ? j / m : -((-j + m - 1) / m);
        return q[j - round * m] + round * n;
    };
    vector<int> fail(m, 0);
    for (int i = 1, k = 0; i < m; i++) {
        while (k && (p[i] - p[k]) % 2 != 0) k = fail[k - 1];
        if ((p[i] - p[k]) % 2 == 0) k++;
        fail[i] = k;
    }
    vector<char> fits(2 * m, 0);
    bool any = false;
    for (int i = 0, k = 0; i < 3 * m - 1; i++) {
        int v = q[i % m] % 2;
        while (k && (k == m || v != p[k] % 2)) k = fail[k - 1];
        if (v == p[k] % 2) k++;
        if (k == m) {
            fits[i - m + 1] = 1;
            any = true;
            if (m == 1) k = 0;
        }
    }
    if (!any) return -1;
    vector<int> border(n);
    int diff = 0;
    for (int i = 0; i < n; i++) {
        diff += (s[i] == '1') - (t[i] == '1');
        border[i] = diff;  // viz: border
    }
    nth_element(border.begin(), border.begin() + n / 2, border.end());
    int middle = -border[n / 2];
    long long best = -1;
    for (int step : {1, -1}) {
        int r = middle;
        while (!fits[((r % (2 * m)) + 2 * m) % (2 * m)]) r += step;
        long long cost = 0;
        for (int k = 0; k < m; k++) cost += llabs(p[k] - goal(k + r));
        cost /= 2;
        if (best < 0 || cost < best) best = cost;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int boards;
    cin >> boards;
    while (boards--) {
        string s, t;
        cin >> s >> t;
        cout << fewestSlides(s, t) << '\n';
    }
    return 0;
}
