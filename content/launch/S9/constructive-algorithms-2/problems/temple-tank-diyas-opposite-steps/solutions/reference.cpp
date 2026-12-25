#include <bits/stdc++.h>
using namespace std;

struct Line {
    int i, j;
    long long s;
};

// Fill plan with the lines and return true, or return false if the pattern cannot be made.
bool diyaMoves(int n, const vector<int>& a, const vector<int>& b, vector<Line>& plan) {
    int m = a.size();
    long long gap = 0;
    for (int i = 0; i < m; i++) gap += (long long)a[i] - b[i];
    if (gap % n != 0) return false;
    long long shift = gap / n;
    vector<int> order(m), goal = b;
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return a[x] < a[y]; });
    sort(goal.begin(), goal.end());
    vector<long long> walk(m);
    for (int place = 0; place < m; place++) {
        int diya = order[place];
        long long to = place + shift;
        long long at = ((to % m) + m) % m;
        long long turns = (to - at) / m;
        walk[diya] = goal[at] + turns * n - a[diya];  // viz: target
    }
    vector<int> plus, minus;
    for (int i : order) {
        if (walk[i] > 0) plus.push_back(i);
        if (walk[i] < 0) minus.push_back(i);
    }
    size_t x = 0, y = 0;
    while (x < plus.size()) {
        int i = plus[x], j = minus[y];
        long long s = min(walk[i], -walk[j]);
        walk[i] -= s;
        walk[j] += s;
        plan.push_back({i + 1, j + 1, s});  // viz: pair
        if (walk[i] == 0) x++;
        if (walk[j] == 0) y++;
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(m), b(m);
    for (int& v : a) cin >> v;
    for (int& v : b) cin >> v;
    vector<Line> plan;
    if (!diyaMoves(n, a, b, plan)) {
        cout << -1 << '\n';
        return 0;
    }
    long long total = 0;
    for (const Line& line : plan) total += line.s;
    cout << total << ' ' << plan.size() << '\n';
    for (const Line& line : plan) cout << line.i << ' ' << line.j << ' ' << line.s << '\n';
    return 0;
}
