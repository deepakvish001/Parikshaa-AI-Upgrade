#include <bits/stdc++.h>
using namespace std;

static int common(int a, int b) {
    while (b) {
        int t = a % b;
        a = b;
        b = t;
    }
    return a;
}
// events: {type, a, b}. Return the answers of type 2.
vector<int> billingUnits(const vector<int>& reading, const vector<array<int, 3>>& events) {
    int n = reading.size();
    vector<int> a = reading;
    int size = max(1, n - 1);
    vector<int> tree(2 * size, 0);
    for (int k = 0; k + 1 < n; k++) tree[size + k] = abs(a[k + 1] - a[k]);
    for (int v = size - 1; v > 0; v--) tree[v] = common(tree[2 * v], tree[2 * v + 1]);
    vector<int> answers;
    for (const auto& e : events) {
        int x = e[1], y = e[2];
        if (e[0] == 1) {
            a[x - 1] = y;
            for (int k = x - 2; k <= x - 1; k++) {
                if (k < 0 || k >= n - 1) continue;
                int v = size + k;
                tree[v] = abs(a[k + 1] - a[k]);
                for (v /= 2; v > 0; v /= 2) tree[v] = common(tree[2 * v], tree[2 * v + 1]);  // viz: up
            }
            continue;
        }
        int g = 0;
        for (int lo = size + x - 1, hi = size + min(y, n - 1); lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) g = common(g, tree[lo++]);
            if (hi & 1) g = common(g, tree[--hi]);
        }
        answers.push_back(g);  // viz: tell
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> reading(n);
    for (int& s : reading) cin >> s;
    vector<array<int, 3>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    for (int a : billingUnits(reading, events)) cout << a << '\n';
    return 0;
}
