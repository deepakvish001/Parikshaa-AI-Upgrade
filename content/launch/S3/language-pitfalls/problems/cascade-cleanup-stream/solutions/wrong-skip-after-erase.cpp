#include <bits/stdc++.h>
using namespace std;

// Children kept in a vector per record, cleaned lazily: before answering "3 v", erase the closed
// children from kids[v]. But after an erase the loop still moves on with i++, so the element that
// slid into place i is never checked. 2 closed children side by side leave 1 behind, and the count
// is too high. (It is the same bug as "it = v.erase(it); ++it;" with iterators.)
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> par(n + 1);
    vector<vector<int>> kids(n + 1);
    vector<char> alive(n + 1, 1);
    for (int i = 1; i <= n; i++) {
        cin >> par[i];
        if (par[i] != 0) kids[par[i]].push_back(i);
    }
    long long aliveCount = n;
    string out;
    while (m--) {
        int t, v;
        cin >> t;
        long long res = 0;
        if (t == 2) res = aliveCount;
        else {
            cin >> v;
            if (t == 3) {
                vector<int>& k = kids[v];
                for (size_t i = 0; i < k.size(); i++)
                    if (!alive[k[i]]) k.erase(k.begin() + i);
                res = alive[v] ? (long long)k.size() : 0;
            } else if (alive[v]) {
                vector<int> st = {v};
                while (!st.empty()) {
                    int u = st.back();
                    st.pop_back();
                    alive[u] = 0;
                    res++;
                    for (int c : kids[u])
                        if (alive[c]) st.push_back(c);
                }
                aliveCount -= res;
            }
        }
        out += to_string(res) + '\n';
    }
    cout << out;
    return 0;
}
