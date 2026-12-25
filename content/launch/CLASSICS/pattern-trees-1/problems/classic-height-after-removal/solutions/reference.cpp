#include <bits/stdc++.h>
using namespace std;

// left[v] and right[v] are the next stations (0 for none). Return one answer per query.
vector<int> closedHeights(int n, const vector<int>& left, const vector<int>& right, const vector<int>& queries) {
    vector<int> depth(n + 1, 0), order{1};
    for (size_t i = 0; i < order.size(); i++) {
        int v = order[i];
        for (int c : {left[v], right[v]}) {
            if (!c) continue;
            depth[c] = depth[v] + 1;
            order.push_back(c);
        }
    }
    vector<int> deep = depth;
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i];
        for (int c : {left[v], right[v]}) {
            if (c && deep[c] > deep[v]) deep[v] = deep[c];
        }
    }
    vector<int> first(n), second(n);
    for (int d = 0; d < n; d++) first[d] = second[d] = d - 1;
    for (int v : order) {
        int d = depth[v], r = deep[v];
        if (r > first[d]) {
            second[d] = first[d]; first[d] = r;  // viz: put
        } else if (r > second[d]) {
            second[d] = r;  // viz: put2
        }
    }
    vector<int> answer;
    for (int x : queries) {
        int d = depth[x];
        answer.push_back(deep[x] == first[d] ? second[d] : first[d]);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> left(n + 1, 0), right(n + 1, 0), queries(q);
    for (int v = 1; v <= n; v++) cin >> left[v] >> right[v];
    for (int& x : queries) cin >> x;
    for (int a : closedHeights(n, left, right, queries)) cout << a << '\n';
    return 0;
}
