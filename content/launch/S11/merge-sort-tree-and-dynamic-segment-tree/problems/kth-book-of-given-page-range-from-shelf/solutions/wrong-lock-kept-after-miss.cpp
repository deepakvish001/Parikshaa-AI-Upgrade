#include <bits/stdc++.h>
using namespace std;

// asks[j] is {e, k, x, y} with the locked start e. Return the answers in order.
vector<int> kthBooks(const vector<int>& pages, const vector<array<int, 4>>& asks) {
    int n = pages.size(), size = 1;
    while (size < n) size *= 2;
    vector<vector<int>> tree(2 * size);
    for (int i = 0; i < n; i++) tree[size + i] = {pages[i]};
    for (int v = size - 1; v > 0; v--)
        merge(tree[2 * v].begin(), tree[2 * v].end(), tree[2 * v + 1].begin(), tree[2 * v + 1].end(), back_inserter(tree[v]));
    int last = 0;
    vector<int> out;
    for (auto& [e, k0, x, y] : asks) {
        int k = k0, node = (e ^ last) - 1 + size, answer = -1;
        auto fits = [&](int v) {
            return int(upper_bound(tree[v].begin(), tree[v].end(), y) - lower_bound(tree[v].begin(), tree[v].end(), x));
        };
        while (true) {
            while (node % 2 == 0) node /= 2;
            int fit = fits(node);
            if (fit >= k) {
                while (node < size) {
                    node *= 2;
                    fit = fits(node);
                    if (fit < k) {
                        k -= fit;  // viz: right
                        node++;
                    }
                }
                answer = node - size + 1;
                break;
            }
            k -= fit;  // viz: skip
            node++;
            if ((node & (node - 1)) == 0) break;
        }
        out.push_back(answer);  // viz: say
        if (answer > 0) last = answer;
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> pages(n);
    for (int& p : pages) cin >> p;
    vector<array<int, 4>> asks(q);
    for (auto& a : asks) cin >> a[0] >> a[1] >> a[2] >> a[3];
    for (int r : kthBooks(pages, asks)) cout << r << '\n';
    return 0;
}
