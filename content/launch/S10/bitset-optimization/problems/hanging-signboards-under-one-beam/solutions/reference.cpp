#include <bits/stdc++.h>
using namespace std;

int heaviestLoad(int c, const vector<int>& p, const vector<int>& w) {
    typedef bitset<500001> Totals;
    int n = p.size();
    vector<vector<int>> under(n + 1);
    for (int i = 0; i < n; i++) under[p[i]].push_back(i + 1);
    vector<int> order, todo(under[0].rbegin(), under[0].rend()), size(n + 1, 1);
    while (!todo.empty()) {
        int board = todo.back();
        todo.pop_back();
        order.push_back(board);
        todo.insert(todo.end(), under[board].rbegin(), under[board].rend());
    }
    for (int board = n; board >= 1; board--) size[p[board - 1]] += size[board];
    vector<unique_ptr<Totals>> reach(n + 1);
    auto at = [&](int place) -> Totals& {
        if (!reach[place]) reach[place] = make_unique<Totals>();
        return *reach[place];
    };
    at(0)[0] = 1;
    for (int place = 0; place < n; place++) {
        int board = order[place];
        Totals& totals = at(place);
        at(place + 1) |= totals << w[board - 1];  // viz: board
        at(place + size[board]) |= totals;
        reach[place].reset();
    }
    Totals& last = at(n);
    int best = c;
    while (!last[best]) best--;
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    cin >> n >> c;
    vector<int> p(n), w(n);
    for (int i = 0; i < n; i++) cin >> p[i] >> w[i];
    cout << heaviestLoad(c, p, w) << '\n';
    return 0;
}
