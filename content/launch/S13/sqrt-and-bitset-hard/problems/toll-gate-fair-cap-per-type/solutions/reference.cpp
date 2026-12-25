#include <bits/stdc++.h>
using namespace std;

// types[i] is the type of vehicle i + 1; a plan is {l, r, k}. Return {cap, vehicles through} for each plan.
vector<pair<int, int>> fairCaps(int n, const vector<int>& types, const vector<array<int, 3>>& plans) {
    const int STEP = 200;
    int q = (int)plans.size();
    int width = max(1, (int)(1.5 * n / sqrt((double)q)));
    vector<int> order(q);
    for (int x = 0; x < q; x++) order[x] = x;
    sort(order.begin(), order.end(), [&](int x, int y) {
        int bx = plans[x][0] / width, by = plans[y][0] / width;
        if (bx != by) return bx < by;
        if (plans[x][1] != plans[y][1]) return (plans[x][1] < plans[y][1]) != (bx % 2 == 1);
        return x < y;
    });
    vector<int> amount(n + 1, 0), level(n + STEP + 2, 0), part(n / STEP + 2, 0);
    auto add = [&](int t) {
        int f = ++amount[t];
        level[f]++;
        part[f / STEP]++;
    };
    auto drop = [&](int t) {
        int f = amount[t]--;
        level[f]--;
        part[f / STEP]--;
    };
    vector<pair<int, int>> answers(q);
    int left = 1, right = 0;
    for (int x : order) {
        auto [l, r, k] = plans[x];
        while (left > l) add(types[--left - 1]);
        while (right < r) add(types[right++]);
        while (left < l) drop(types[left++ - 1]);
        while (right > r) drop(types[--right]);
        int room = k, b = 0;
        while (part[b] > 0 && part[b] <= room) room -= part[b++];
        int cap = max(b * STEP - 1, 0);
        while (level[cap + 1] > 0 && level[cap + 1] <= room) {
            room -= level[cap + 1];
            cap++;  // viz: raise
        }
        while (cap > 0 && level[cap] == 0) cap--;
        answers[x] = {cap, k - room};
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> types(n);
    for (int& t : types) cin >> t;
    vector<array<int, 3>> plans(q);
    for (auto& p : plans) cin >> p[0] >> p[1] >> p[2];
    for (auto [cap, through] : fairCaps(n, types, plans)) cout << cap << ' ' << through << '\n';
    return 0;
}
