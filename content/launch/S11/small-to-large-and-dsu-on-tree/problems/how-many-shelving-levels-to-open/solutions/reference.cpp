#include <bits/stdc++.h>
using namespace std;

// parent and value are 1-indexed; parent[1] is 0. Return {total, levels} for rooms 1..n.
vector<pair<long long, int>> openLevels(int n, const vector<int>& parent, const vector<int>& value) {
    vector<int> height(n + 1, 1), tall(n + 1, 0), head(n + 1, 0), nxt(n + 1, 0), base(n + 1, 0);
    for (int v = n; v > 1; v--) {
        int p = parent[v];
        nxt[v] = head[p];
        head[p] = v;
        if (height[v] + 1 > height[p]) { height[p] = height[v] + 1; tall[p] = v; }
    }
    int used = 0;
    for (int v = 1; v <= n; v++) {
        if (v > 1 && tall[parent[v]] == v) base[v] = base[parent[v]];
        else { base[v] = used; used += height[v]; }
    }
    vector<long long> total(n, 0), best(n, 0);
    vector<int> levels(n, 0);
    vector<pair<long long, int>> answer(n);
    for (int v = n; v >= 1; v--) {
        int start = base[v], top = start + height[v] - 1, changed = 0;
        for (int c = head[v]; c; c = nxt[c]) {
            if (c == tall[v]) continue;
            int h = height[c], other = base[c] + h - 1;
            for (int t = 0; t < h; t++) total[top - 1 - t] += total[other - t];
            changed = max(changed, h);
        }
        for (int i = top - changed; i < top; i++) {
            if (i > start && best[i - 1] > 0) {
                best[i] = total[i] + best[i - 1];  // viz: fix
                levels[i] = levels[i - 1] + 1;
            } else {
                best[i] = total[i];
                levels[i] = 1;
            }
        }
        total[top] = value[v];
        long long deeper = top > start ? best[top - 1] : 0;
        best[top] = value[v] + max(deeper, 0LL);
        levels[top] = deeper > 0 ? levels[top - 1] + 1 : 1;
        answer[v - 1] = {best[top], levels[top]};  // viz: open
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0), value(n + 1);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 1; i <= n; i++) cin >> value[i];
    for (auto [total, levels] : openLevels(n, parent, value)) cout << total << ' ' << levels << '\n';
    return 0;
}
