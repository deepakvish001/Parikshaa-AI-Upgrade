#include <bits/stdc++.h>
using namespace std;

struct Sledge {
    long long rest, load;
    int child;  // 0 for the passage towards cavern 1
};
// up[i], load[i], ride[i] for i = 2..n. Return the answers at places 1..n.
vector<long long> finishTimes(int n, const vector<int>& up, const vector<long long>& load, const vector<long long>& ride) {
    vector<vector<int>> kids(n + 1);
    for (int i = 2; i <= n; i++) kids[up[i]].push_back(i);
    vector<long long> down(n + 1, 0), above(n + 1, 0), answer(n + 1, 0);
    vector<Sledge> items;
    auto collect = [&](int v) {
        items.clear();
        for (int c : kids[v]) items.push_back({ride[c] + down[c], load[c], c});
    };
    auto order = [&]() {
        sort(items.begin(), items.end(), [](const Sledge& x, const Sledge& y) { return x.rest > y.rest; });
    };
    for (int v = n; v >= 1; v--) {
        collect(v);
        order();
        long long clock = 0;
        for (const Sledge& x : items) {
            clock += x.load;
            down[v] = max(down[v], clock + x.rest);
        }
    }
    vector<long long> before;
    for (int v = 1; v <= n; v++) {
        collect(v);
        if (v > 1) items.push_back({above[v], load[v], 0});
        order();
        before.assign(1, 0);
        long long clock = 0;
        for (const Sledge& x : items) {
            clock += x.load;
            before.push_back(max(before.back(), clock + x.rest));
        }
        answer[v] = before.back();  // viz: start
        long long after = 0;
        for (int i = (int)items.size() - 1; i >= 0; i--) {
            const Sledge& x = items[i];
            if (x.child) above[x.child] = ride[x.child] + max(before[i], after - x.load);
            after = max(after, clock + x.rest);
            clock -= x.load;
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> up(n + 1);
    vector<long long> load(n + 1), ride(n + 1);
    for (int i = 2; i <= n; i++) cin >> up[i] >> load[i] >> ride[i];
    vector<long long> answer = finishTimes(n, up, load, ride);
    for (int v = 1; v <= n; v++) cout << answer[v] << '\n';
    return 0;
}
