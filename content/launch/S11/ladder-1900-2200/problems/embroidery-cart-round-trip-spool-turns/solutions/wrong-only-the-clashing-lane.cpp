#include <bits/stdc++.h>
using namespace std;

// lane i goes from u[i] to v[i] and turns the spool by t[i]. Return the number of risky stalls.
int countStalls(int n, long long k, const vector<int>& u, const vector<int>& v, const vector<long long>& t) {
    int m = u.size();
    vector<vector<int>> out(n + 1), back(n + 1);
    for (int i = 0; i < m; i++) {
        out[u[i]].push_back(v[i]);
        back[v[i]].push_back(i);
    }
    vector<int> order, stk, at(n + 1, 0), comp(n + 1, 0), size(n + 1, 0);
    vector<char> seen(n + 1, 0), bad(n + 1, 0);
    for (int s = 1; s <= n; s++) {
        if (seen[s]) continue;
        seen[s] = 1;
        stk.push_back(s);
        while (!stk.empty()) {
            int x = stk.back();
            if (at[x] < (int)out[x].size()) {
                int y = out[x][at[x]++];
                if (!seen[y]) { seen[y] = 1; stk.push_back(y); }
            } else {
                stk.pop_back();
                order.push_back(x);
            }
        }
    }
    vector<long long> mark(n + 1, 0);
    int groups = 0;
    for (int j = n - 1; j >= 0; j--) {
        int s = order[j];
        if (comp[s]) continue;
        comp[s] = ++groups;
        stk.push_back(s);
        while (!stk.empty()) {
            int x = stk.back();
            stk.pop_back();
            size[groups]++;  // viz: take
            for (int e : back[x]) {
                int y = u[e];
                if (!comp[y]) {
                    comp[y] = groups;
                    mark[y] = (mark[x] - t[e] + k) % k;
                    stk.push_back(y);
                }
            }
        }
    }
    for (int i = 0; i < m; i++)
        if (comp[u[i]] == comp[v[i]] && (mark[u[i]] + t[i]) % k != mark[v[i]])
            bad[comp[u[i]]] = 1;  // viz: clash
    set<int> ends;
    for (int i = 0; i < m; i++)
        if (comp[u[i]] == comp[v[i]] && (mark[u[i]] + t[i]) % k != mark[v[i]]) {
            ends.insert(u[i]);
            ends.insert(v[i]);
        }
    return (int)ends.size();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<int> u(m), v(m);
    vector<long long> t(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i] >> t[i];
    cout << countStalls(n, k, u, v, t) << '\n';
    return 0;
}
