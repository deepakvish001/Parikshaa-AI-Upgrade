#include <bits/stdc++.h>
using namespace std;

struct Graph {
    vector<int> head, nxt, to;
    int node() {
        head.push_back(-1);
        return head.size() - 1;
    }
    void arc(int x, int y) {
        to.push_back(y);
        nxt.push_back(head[x]);
        head[x] = to.size() - 1;
    }
    void imply(int x, int y) {
        arc(x, y);
        arc(y ^ 1, x ^ 1);
    }
};
// hides[i] = {r1, p1, r2, p2}. Return a string of 'A' and 'B', or "" if it cannot be done.
string placeSnakes(int n, const vector<array<int, 4>>& hides) {
    Graph g;
    g.head.assign(2 * n, -1);
    vector<vector<int>> groups(200002);
    for (int i = 0; i < n; i++) {
        for (int c = 0; c < 2; c++) {
            groups[hides[i][2 * c]].push_back(2 * i + c);
            groups[100001 + hides[i][2 * c + 1]].push_back(2 * i + c);  // viz: add
        }
    }
    for (auto& members : groups) {
        if (members.size() < 2) continue;
        int used = -1;
        for (int literal : members) {
            int now = g.node();
            g.node();
            g.imply(literal, now);
            if (used >= 0) {
                g.imply(used, now);
                g.imply(used, literal ^ 1);
            }
            used = now;
        }
    }
    int size = g.head.size(), timer = 0, comps = 0;
    vector<int> index(size, 0), low(size, 0), comp(size, -1), edge = g.head, stack, work;
    for (int root = 0; root < size; root++) {
        if (index[root]) continue;
        index[root] = low[root] = ++timer;
        stack.push_back(root);
        work.push_back(root);
        while (!work.empty()) {
            int x = work.back();
            if (edge[x] >= 0) {
                int y = g.to[edge[x]];
                edge[x] = g.nxt[edge[x]];
                if (!index[y]) {
                    index[y] = low[y] = ++timer;
                    stack.push_back(y);
                    work.push_back(y);
                } else if (comp[y] < 0) {
                    low[x] = min(low[x], index[y]);
                }
                continue;
            }
            work.pop_back();
            if (!work.empty()) low[work.back()] = min(low[work.back()], low[x]);
            if (low[x] == index[x]) {
                while (true) {
                    int y = stack.back();
                    stack.pop_back();
                    comp[y] = comps;
                    if (y == x) break;
                }
                comps++;
            }
        }
    }
    string answer;
    for (int i = 0; i < n; i++) {
        if (comp[2 * i] == comp[2 * i + 1]) return "";
        answer += comp[2 * i] < comp[2 * i + 1] ? 'A' : 'B';
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 4>> hides(n);
    for (auto& h : hides)
        for (int& x : h) cin >> x;
    string answer = placeSnakes(n, hides);
    if (answer.empty()) cout << "NO\n";
    else cout << "YES\n" << answer << '\n';
    return 0;
}
