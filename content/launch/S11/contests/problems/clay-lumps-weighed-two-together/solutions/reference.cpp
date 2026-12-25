#include <bits/stdc++.h>
using namespace std;

struct Event {
    char kind;
    int a, b;
    long long s;  // 0 for a question
};

struct Lumps {
    vector<int> parent, sign;
    vector<long long> offset, value;
    vector<char> known;

    Lumps(int n) : parent(n + 1), sign(n + 1, 1), offset(n + 1, 0), value(n + 1, 0), known(n + 1, 0) {
        iota(parent.begin(), parent.end(), 0);
    }

    int find(int v) {
        vector<int> path;
        while (parent[v] != v) {
            path.push_back(v);
            v = parent[v];
        }
        for (int i = (int)path.size() - 1; i >= 0; i--) {
            int u = path[i], p = parent[u];
            if (p == v) continue;
            offset[u] += sign[u] * offset[p];
            sign[u] *= sign[p];
            parent[u] = v;
        }
        return v;
    }
};

// Return the answers to the questions, in order.
vector<long long> pairWeights(int n, const vector<Event>& events) {
    Lumps g(n);
    vector<long long> answers;
    for (const Event& e : events) {
        int ra = g.find(e.a), rb = g.find(e.b);  // viz: event
        int sa = g.sign[e.a], sb = g.sign[e.b];
        long long da = g.offset[e.a], db = g.offset[e.b];
        if (e.kind == '?') {
            if (ra == rb && sa != sb) answers.push_back(da + db);
            else if (g.known[ra] && g.known[rb]) answers.push_back(sa * g.value[ra] + da + sb * g.value[rb] + db);
            else answers.push_back(-1);
        } else if (ra != rb) {
            g.parent[rb] = ra;
            g.sign[rb] = -sa * sb;
            g.offset[rb] = sb * (e.s - da - db);
            if (!g.known[ra] && g.known[rb]) {
                g.known[ra] = 1;
                g.value[ra] = (g.value[rb] - g.offset[rb]) * g.sign[rb];
            }
        } else if (sa == sb) {
            g.known[ra] = 1;
            g.value[ra] = sa * (e.s - da - db) / 2;
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<Event> events(q);
    for (Event& e : events) {
        cin >> e.kind >> e.a >> e.b;
        e.s = 0;
        if (e.kind == '+') cin >> e.s;
    }
    for (long long x : pairWeights(n, events)) cout << x << '\n';
    return 0;
}
