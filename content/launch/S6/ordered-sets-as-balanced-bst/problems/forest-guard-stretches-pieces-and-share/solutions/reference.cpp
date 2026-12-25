#include <bits/stdc++.h>
using namespace std;

// orders holds {l, r, g}. Return {pieces, kilometres of g} after each.
vector<pair<int, int>> guardPath(int n, const vector<array<int, 3>>& orders) {
    map<int, int> owner = {{1, 0}};
    vector<int> held(100001, 0);
    held[0] = n;
    vector<pair<int, int>> answers;
    auto cut = [&](int x) {
        if (x <= n && !owner.count(x)) owner[x] = prev(owner.lower_bound(x))->second;
    };
    for (const auto& [l, r, g] : orders) {
        cut(l);
        cut(r + 1);
        auto it = owner.find(l);
        while (it != owner.end() && it->first <= r) {
            auto after = next(it);
            int end = after == owner.end() ? n + 1 : after->first;
            held[it->second] -= end - it->first;
            it = owner.erase(it);
        }
        auto mine = owner.insert({l, g}).first;
        held[g] += r - l + 1;
        auto right = next(mine);
        if (right != owner.end() && right->second == g) owner.erase(right);
        if (mine != owner.begin() && prev(mine)->second == g) owner.erase(mine);
        answers.push_back({(int)owner.size(), held[g]});  // viz: done
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 3>> orders(q);
    for (auto& [l, r, g] : orders) cin >> l >> r >> g;
    for (const auto& [pieces, share] : guardPath(n, orders)) cout << pieces << ' ' << share << '\n';
    return 0;
}
