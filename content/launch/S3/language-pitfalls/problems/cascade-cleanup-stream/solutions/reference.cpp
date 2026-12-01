#include <bits/stdc++.h>
using namespace std;

// kids[u] holds the ids of the alive children of u. Closing v: erase v from its parent's set (a
// set no loop is walking), then walk v's subtree with our own stack. For each record u we first
// copy its children onto the stack, and only then empty kids[u] with clear(). So no set is
// changed while a range-for walks it, and there is no recursion to run out of stack on a chain
// of 10^5 records. Every record is closed at most once: O(n log n) set work in all.
int n, m;
vector<int> par;
vector<set<int>> kids;
vector<char> alive;
long long aliveCount;
string out;

int closeRecord(int v) {
    if (!alive[v]) return 0;
    if (par[v] != 0) kids[par[v]].erase(v);
    int removed = 0;
    vector<int> st = {v};
    while (!st.empty()) {
        int u = st.back();
        st.pop_back();
        alive[u] = 0;
        removed++;
        for (auto it = kids[u].rbegin(); it != kids[u].rend(); ++it) st.push_back(*it);
        kids[u].clear();                                                           // viz: close
    }
    aliveCount -= removed;
    return removed;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n >> m;
    par.assign(n + 1, 0);
    kids.assign(n + 1, set<int>());
    alive.assign(n + 1, 1);
    for (int i = 1; i <= n; i++) {
        cin >> par[i];
        if (par[i] != 0) kids[par[i]].insert(i);
    }
    aliveCount = n;
    while (m--) {
        int t, v = 0;
        cin >> t;
        long long res;
        if (t == 2) res = aliveCount;
        else {
            cin >> v;
            res = (t == 1) ? closeRecord(v) : (long long)kids[v].size();
        }
        out += to_string(res);                                                     // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
