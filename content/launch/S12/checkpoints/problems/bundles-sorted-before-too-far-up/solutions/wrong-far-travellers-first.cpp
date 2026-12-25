#include <bits/stdc++.h>
using namespace std;

// arrays are indexed 1..n. Return the number of letters sorted.
long long mostSorted(int n, const vector<int>& parent, const vector<long long>& a, const vector<long long>& c, const vector<int>& k) {
    vector<int> depth(n + 1, 0);
    for (int i = 2; i <= n; i++) depth[i] = depth[parent[i]] + 1;
    vector<priority_queue<pair<int, long long>>> waiting(n + 1);
    long long total = 0;
    for (int u = n; u >= 1; u--) {
        auto& heap = waiting[u];
        if (a[u]) heap.push({-max(0, depth[u] - k[u]), a[u]});
        long long room = c[u];
        while (!heap.empty() && room > 0) {
            auto top = heap.top();
            heap.pop();
            long long used = min(room, top.second);
            room -= used;
            total += used;
            if (used < top.second) heap.push({top.first, top.second - used});  // viz: part
        }
        priority_queue<pair<int, long long>> keep;
        while (!heap.empty()) {
            if (-heap.top().first < depth[u]) keep.push(heap.top());
            heap.pop();
        }
        heap.swap(keep);
        int up = parent[u];
        if (up) {  // viz: merge
            if (waiting[up].size() < heap.size()) swap(waiting[up], heap);
            while (!heap.empty()) {
                waiting[up].push(heap.top());
                heap.pop();
            }
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1), k(n + 1);
    vector<long long> a(n + 1), c(n + 1);
    for (int i = 1; i <= n; i++) cin >> parent[i] >> a[i] >> c[i] >> k[i];
    cout << mostSorted(n, parent, a, c, k) << '\n';
    return 0;
}
