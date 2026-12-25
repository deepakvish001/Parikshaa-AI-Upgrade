#include <bits/stdc++.h>
using namespace std;

// question j: start at pole starts[j], height at least needs[j], take the ks[j]-th one.
vector<int> findPoles(const vector<int>& height, const vector<int>& starts, const vector<int>& needs, const vector<int>& ks) {
    int n = height.size(), q = starts.size();
    vector<int> tree(n + 1, 0), tall(n), order(q), answer(q, -1);
    iota(tall.begin(), tall.end(), 0);
    iota(order.begin(), order.end(), 0);
    sort(tall.begin(), tall.end(), [&](int a, int b) { return height[a] > height[b]; });
    sort(order.begin(), order.end(), [&](int a, int b) { return needs[a] > needs[b]; });
    int top = 1;
    while (top * 2 <= n) top *= 2;
    int active = 0;
    for (int j : order) {
        while (active < n && height[tall[active]] >= needs[j]) {
            for (int i = tall[active] + 1; i <= n; i += i & -i) {
                tree[i] += 1;  // viz: add
            }
            active++;
        }
        int rank = ks[j];
        for (int i = starts[j] - 1; i > 0; i -= i & -i) rank += tree[i];
        if (rank > active) continue;
        int pos = 0;
        for (int step = top; step > 0; step /= 2) {
            if (pos + step <= n && tree[pos + step] < rank) {
                pos += step;
                rank -= tree[pos];
            }
        }
        answer[j] = pos + 1;  // viz: found
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> height(n), starts(q), needs(q), ks(q);
    for (int& x : height) cin >> x;
    for (int i = 0; i < q; i++) cin >> starts[i] >> needs[i] >> ks[i];
    for (int x : findPoles(height, starts, needs, ks)) cout << x << '\n';
    return 0;
}
