#include <bits/stdc++.h>
using namespace std;

struct Zones {
    int width = 1;
    vector<int> low, many, add;

    Zones(int n) {
        while (width < n) width *= 2;
        low.assign(2 * width, n + 1);
        many.assign(2 * width, 1);
        add.assign(2 * width, 0);
        for (int x = 0; x < n; x++) low[width + x] = 0;
        for (int node = width - 1; node > 0; node--) pull(node);
    }

    void pull(int node) {
        int a = low[2 * node], b = low[2 * node + 1];
        low[node] = min(a, b) + add[node];
        many[node] = (a <= b ? many[2 * node] : 0) + (b <= a ? many[2 * node + 1] : 0);
    }

    void change(int left, int right, int delta) {
        for (int l = left + width, r = right + width + 1; l < r; l >>= 1, r >>= 1) {
            if (l & 1) {
                low[l] += delta;
                add[l] += delta;
                l++;
            }
            if (r & 1) {
                --r;
                low[r] += delta;
                add[r] += delta;
            }
        }
        for (int node = (left + width) >> 1; node > 0; node >>= 1) pull(node);
        for (int node = (right + width) >> 1; node > 0; node >>= 1) pull(node);
    }

    int ask(int left, int right) const {
        int best = INT_MAX, total = 0;
        auto take = [&](int node) {
            int value = low[node];
            for (int up = node >> 1; up > 0; up >>= 1) value += add[up];
            if (value < best) {
                best = value;
                total = many[node];
            } else if (value == best) {
                total += many[node];
            }
        };
        for (int l = left + width, r = right + width + 1; l < r; l >>= 1, r >>= 1) {
            if (l & 1) take(l++);
            if (r & 1) take(--r);
        }
        return total;
    }
};

// parent[i] is the parent of junction i (i = 2..n); each event is {t, v}. Return the answers of t = 2.
vector<int> sharedHub(int n, const vector<int>& parent, const vector<pair<int, int>>& events) {
    vector<int> size(n + 1, 1), first(n + 1, 0), nextFree(n + 1, 1);
    for (int i = n; i >= 2; i--) size[parent[i]] += size[i];
    for (int i = 2; i <= n; i++) {
        first[i] = nextFree[parent[i]];
        nextFree[parent[i]] += size[i];
        nextFree[i] = first[i] + 1;
    }
    Zones zones(n);
    vector<char> opened(n + 1, 0);
    vector<int> answers;
    for (const auto& event : events) {
        int v = event.second;
        int left = first[v], right = first[v] + size[v] - 1;
        if (event.first == 1) {
            opened[v] ^= 1;
            zones.change(left, right, opened[v] ? 1 : -1);  // viz: flip
        } else {
            answers.push_back(zones.ask(left, right));  // viz: ask
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    vector<pair<int, int>> events(q);
    for (auto& event : events) cin >> event.first >> event.second;
    for (int answer : sharedHub(n, parent, events)) cout << answer << '\n';
    return 0;
}
