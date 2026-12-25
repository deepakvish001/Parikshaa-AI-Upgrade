#include <bits/stdc++.h>
using namespace std;

struct Note {
    int a;
    string s;
    int p;
    int b;
    string t;
    int q;
};

static bool possible(int limit, const vector<pair<int, int>>& cuts, const vector<int>& head, const vector<int>& nxt, const vector<int>& to) {
    int size = 2 * cuts.size(), clock = 0, parts = 0;
    vector<int> seen(size, 0), low(size, 0), part(size, 0), edge(size, 0), extra(size, 0), stack, work;
    for (int k = 0; k < (int)cuts.size(); k++) if (cuts[k].second > limit) extra[2 * k] = 1;
    for (int root = 0; root < size; root++) {
        if (seen[root]) continue;
        seen[root] = low[root] = ++clock;
        edge[root] = head[root];
        stack.push_back(root);
        work.push_back(root);
        while (!work.empty()) {
            int node = work.back(), go = -1;
            if (extra[node]) { extra[node] = 0; go = node + 1; }
            else if (edge[node] >= 0) { go = to[edge[node]]; edge[node] = nxt[edge[node]]; }
            if (go >= 0) {
                if (!seen[go]) {
                    seen[go] = low[go] = ++clock;
                    edge[go] = head[go];
                    stack.push_back(go);
                    work.push_back(go);
                } else if (!part[go] && seen[go] < low[node]) low[node] = seen[go];
                continue;
            }
            work.pop_back();
            if (!work.empty() && low[node] < low[work.back()]) low[work.back()] = low[node];
            if (low[node] == seen[node]) {
                parts++;
                while (true) {
                    int x = stack.back();
                    stack.pop_back();
                    part[x] = parts;
                    if (x == node) break;
                }
            }
        }
    }
    for (int k = 0; k < size; k += 2) if (part[k] == part[k + 1]) return false;
    return true;
}

int latestStart(int n, const vector<Note>& notes) {
    vector<pair<int, int>> cuts;
    for (const Note& x : notes) {
        int c = x.s == ">=" ? x.p : x.p + 1, d = x.t == ">=" ? x.q : x.q + 1;
        if (c > 0) cuts.push_back({x.a, c});
        if (d > 0) cuts.push_back({x.b, d});
    }
    sort(cuts.begin(), cuts.end());
    cuts.erase(unique(cuts.begin(), cuts.end()), cuts.end());
    auto index = [&](int who, int cut) { return int(lower_bound(cuts.begin(), cuts.end(), make_pair(who, cut)) - cuts.begin()); };
    vector<int> head(2 * cuts.size(), -1), nxt, to;
    auto add = [&](int u, int v) { to.push_back(v); nxt.push_back(head[u]); head[u] = to.size() - 1; };
    for (const Note& x : notes) {
        if ((x.s == ">=" && x.p == 0) || (x.t == ">=" && x.q == 0)) continue;
        int u = x.s == ">=" ? 2 * index(x.a, x.p) : 2 * index(x.a, x.p + 1) + 1;
        int v = x.t == ">=" ? 2 * index(x.b, x.q) : 2 * index(x.b, x.q + 1) + 1;  // viz: note
        add(u ^ 1, v);
        add(v ^ 1, u);
    }
    for (int k = 0; k + 1 < (int)cuts.size(); k++)
        if (cuts[k].first == cuts[k + 1].first) {
            add(2 * k + 2, 2 * k);
            add(2 * k + 1, 2 * k + 3);
        }
    vector<int> limits{0};
    for (auto& c : cuts) limits.push_back(c.second);
    sort(limits.begin(), limits.end());
    limits.erase(unique(limits.begin(), limits.end()), limits.end());
    if (!possible(limits.back(), cuts, head, nxt, to)) return -1;
    int low = 0, high = limits.size() - 1;
    while (low < high) {
        int mid = (low + high) / 2;
        if (possible(limits[mid], cuts, head, nxt, to)) high = mid;
        else low = mid + 1;
    }
    return limits[low];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<Note> notes(m);
    for (Note& x : notes) cin >> x.a >> x.s >> x.p >> x.b >> x.t >> x.q;
    cout << latestStart(n, notes) << '\n';
    return 0;
}
