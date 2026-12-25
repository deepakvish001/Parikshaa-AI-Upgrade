#include <bits/stdc++.h>
using namespace std;

// parent[i] and gain[i] for stations i = 1..n (index 0 unused). Return n lengths.
vector<int> bestStretch(const vector<int>& parent, const vector<long long>& gain) {
    int n = (int)gain.size() - 1;
    vector<int> head(n + 1, 0), nextKid(n + 1, 0);
    for (int v = 2; v <= n; v++) {
        nextKid[v] = head[parent[v]];
        head[parent[v]] = v;
    }
    vector<long long> depth(n + 1, 0), total(n + 1, 0);
    vector<int> hull(n + 2, 0), place(n + 1), old(n + 1), before(n + 1), answer(n), todo = {1};
    int size = 1;
    while (!todo.empty()) {
        int v = todo.back();
        todo.pop_back();
        if (v < 0) {
            hull[place[-v]] = old[-v];
            size = before[-v];
            continue;
        }
        int up = parent[v];
        depth[v] = depth[up] + 1;
        total[v] = total[up] + gain[v];
        int low = 0, high = size - 1;
        while (low < high) {
            int mid = (low + high + 1) / 2;
            int a = hull[mid - 1], b = hull[mid];
            if ((long long)((unsigned long long)(total[b] - total[a]) * (depth[v] - depth[b])) < (long long)((unsigned long long)(total[v] - total[b]) * (depth[b] - depth[a])))
                low = mid;
            else
                high = mid - 1;
        }
        answer[v - 1] = depth[v] - depth[hull[low]];  // viz: station
        place[v] = low + 1;
        old[v] = hull[low + 1];
        before[v] = size;
        hull[low + 1] = v;
        size = low + 2;
        todo.push_back(-v);
        for (int k = head[v]; k; k = nextKid[k]) todo.push_back(k);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> gain(n + 1, 0);
    vector<int> parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> gain[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    vector<int> answer = bestStretch(parent, gain);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
