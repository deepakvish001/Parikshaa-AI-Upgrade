#include <bits/stdc++.h>
using namespace std;

// crowd[1..n]; track i joins a[i] and b[i]. Return the helpers of stations 1..n.
vector<int> busierStation(int n, const vector<int>& crowd, const vector<int>& a, const vector<int>& b) {
    vector<int> head(n + 1, -1), nxt, to;
    for (size_t i = 0; i < a.size(); i++) {
        to.push_back(b[i]); nxt.push_back(head[a[i]]); head[a[i]] = to.size() - 1;
        to.push_back(a[i]); nxt.push_back(head[b[i]]); head[b[i]] = to.size() - 1;
    }
    vector<int> up(n + 1, 0), helper(n + 1, 0), path(n + 1, 0);
    vector<int> place(n + 1), old(n + 1), length(n + 1), todo = {1};
    int size = 0;
    while (!todo.empty()) {
        int v = todo.back();
        todo.pop_back();
        if (v < 0) {
            v = -v;
            path[place[v]] = old[v];
            size = length[v];
            continue;
        }
        int low = 0, high = size;
        while (low < high) {
            int mid = (low + high) / 2;
            if (crowd[path[mid]] > crowd[v]) low = mid + 1;
            else high = mid;
        }
        helper[v] = low ? path[low - 1] : 0;  // viz: help
        place[v] = low;
        old[v] = path[low];
        length[v] = size;
        path[low] = v;
        size = low + 1;
        todo.push_back(-v);
        for (int e = head[v]; e >= 0; e = nxt[e])
            if (to[e] != up[v]) {
                up[to[e]] = v;
                todo.push_back(to[e]);
            }
    }
    return vector<int>(helper.begin() + 1, helper.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> crowd(n + 1, 0), a(n - 1), b(n - 1);
    for (int i = 1; i <= n; i++) cin >> crowd[i];
    for (int i = 0; i < n - 1; i++) cin >> a[i] >> b[i];
    vector<int> helper = busierStation(n, crowd, a, b);
    for (int i = 0; i < n; i++) cout << helper[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
