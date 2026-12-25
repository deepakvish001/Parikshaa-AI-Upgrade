#include <bits/stdc++.h>
using namespace std;

static int child[2400100][2], cnt[2400100];
static int used = 3;  // node 1 is the red root, node 2 is the green root
static long long total = 0;

static void add(int node, int value) {
    cnt[node]++;
    for (int b = 29; b >= 0; b--) {
        int bit = (value >> b) & 1;
        if (!child[node][bit]) child[node][bit] = used++;
        node = child[node][bit];
        cnt[node]++;
    }
}

static int match(int u, int v, int b, int glow) {
    if (!cnt[u] || !cnt[v]) return 0;
    int made = 0;
    if (b < 0) {
        made = std::min(cnt[u], cnt[v]);
        total += (long long)made * glow;  // viz: pair
    } else {
        int high = glow | (1 << b);
        made += match(child[u][0], child[v][1], b - 1, high);
        made += match(child[u][1], child[v][0], b - 1, high);
        made += match(child[u][0], child[v][0], b - 1, glow);
        made += match(child[u][1], child[v][1], b - 1, glow);
    }
    cnt[u] -= made;
    cnt[v] -= made;
    return made;
}

long long pairTotal(int n, const vector<int>& red, const vector<int>& green) {
    for (int x : red) add(1, x);  // viz: red
    for (int x : green) add(2, x);  // viz: green
    match(1, 2, 29, 0);
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> red(n), green(n);
    for (int& x : red) cin >> x;
    for (int& x : green) cin >> x;
    cout << pairTotal(n, red, green) << '\n';
    return 0;
}
