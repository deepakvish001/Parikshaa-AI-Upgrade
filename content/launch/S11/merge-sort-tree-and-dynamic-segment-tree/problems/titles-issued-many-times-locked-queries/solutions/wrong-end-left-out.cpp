#include <bits/stdc++.h>
using namespace std;

// asks[j] is a locked pair {x, y}. Return the answers in order.
vector<int> popularTitles(const vector<int>& titles, int m, const vector<pair<int, int>>& asks) {
    int n = titles.size(), size = 1;
    while (size < n) size *= 2;
    vector<vector<int>> enough(2 * size), more(2 * size);
    unordered_map<int, vector<int>> where;
    for (int i = 1; i <= n; i++) {
        vector<int>& at = where[titles[i - 1]];
        at.push_back(i);
        int k = at.size();
        enough[size + i - 1] = {k >= m ? at[k - m] : 0};
        more[size + i - 1] = {k > m ? at[k - m - 1] : 0};
    }
    for (auto* tree : {&enough, &more})
        for (int v = size - 1; v > 0; v--) {
            auto& a = (*tree)[2 * v];
            auto& b = (*tree)[2 * v + 1];
            merge(a.begin(), a.end(), b.begin(), b.end(), back_inserter((*tree)[v]));
        }
    int last = 0;
    vector<int> out;
    for (auto& [x, y] : asks) {
        int l = x ^ last, r = y ^ last;
        last = 0;
        vector<int> nodes;
        for (int a = l - 1 + size, b = r - 1 + size; a < b; a /= 2, b /= 2) {
            if (a & 1) nodes.push_back(a++);
            if (b & 1) nodes.push_back(--b);
        }
        for (int v : nodes) {
            last += enough[v].end() - lower_bound(enough[v].begin(), enough[v].end(), l);
            last -= more[v].end() - lower_bound(more[v].begin(), more[v].end(), l);  // viz: block
        }
        out.push_back(last);  // viz: say
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, m;
    cin >> n >> q >> m;
    vector<int> titles(n);
    for (int& t : titles) cin >> t;
    vector<pair<int, int>> asks(q);
    for (auto& [x, y] : asks) cin >> x >> y;
    for (int a : popularTitles(titles, m, asks)) cout << a << '\n';
    return 0;
}
