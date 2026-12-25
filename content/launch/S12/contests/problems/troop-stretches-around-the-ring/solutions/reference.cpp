#include <bits/stdc++.h>
using namespace std;

struct Event { int kind, a, b; };
// kind 1 joins the troops of a and b, kind 2 takes a out. Return the answer after each event.
vector<int> countStretches(int n, const vector<Event>& events) {
    int ids = n + events.size();
    vector<int> troop(n), head(ids, -1), size_(ids, 0), nxt(n, -1), prv(n, -1);
    for (int i = 0; i < n; i++) {
        troop[i] = head[i] = i;
        size_[i] = 1;
    }
    int edges = n > 1 ? n : 0;
    auto move_ = [&](int x, int t) {
        int old = troop[x], left = (x + n - 1) % n, right = (x + 1) % n;
        if (n > 1) edges -= (troop[left] != old) + (troop[right] != old);
        if (prv[x] >= 0) nxt[prv[x]] = nxt[x];
        else head[old] = nxt[x];
        if (nxt[x] >= 0) prv[nxt[x]] = prv[x];
        size_[old]--;
        troop[x] = t;
        prv[x] = -1;
        nxt[x] = head[t];
        if (head[t] >= 0) prv[head[t]] = x;
        head[t] = x;
        size_[t]++;
        if (n > 1) edges += (troop[left] != t) + (troop[right] != t);
    };
    int fresh = n;
    vector<int> out;
    for (const Event& ev : events) {
        int x = troop[ev.a - 1];
        if (ev.kind == 1) {
            int y = troop[ev.b - 1];
            if (x != y) {
                if (size_[x] < size_[y]) swap(x, y);
                while (head[y] >= 0) move_(head[y], x);
            }
        } else if (size_[x] > 1) {
            move_(ev.a - 1, fresh++);
        }
        out.push_back(max(1, edges));  // viz: event
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<Event> events(q);
    for (auto& ev : events) {
        cin >> ev.kind >> ev.a;
        ev.b = 0;
        if (ev.kind == 1) cin >> ev.b;
    }
    for (int v : countStretches(n, events)) cout << v << '\n';
    return 0;
}
