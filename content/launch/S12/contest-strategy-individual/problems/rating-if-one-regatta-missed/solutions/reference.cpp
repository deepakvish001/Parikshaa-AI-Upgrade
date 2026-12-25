#include <bits/stdc++.h>
using namespace std;

vector<int> ratingsWithoutOne(int start, const vector<int>& perf) {
    int n = perf.size(), real = start;
    vector<int> parent(n), value(n), active, keep, holder(4001), stamp(4001, -1);
    iota(parent.begin(), parent.end(), 0);
    for (int i = 0; i < n; i++) {
        int p = perf[i];
        keep.clear();
        for (int node : active) {
            int v = (3 * value[node] + p) / 4;
            if (stamp[v] == i) {
                parent[node] = holder[v];
            } else {
                value[node] = v;
                stamp[v] = i;
                holder[v] = node;
                keep.push_back(node);
            }
        }
        if (stamp[real] == i) parent[i] = holder[real];
        else value[i] = real, keep.push_back(i);
        active.swap(keep);
        real = (3 * real + p) / 4;  // viz: race
    }
    vector<int> answer(n);
    for (int i = 0; i < n; i++) {
        int node = i;
        while (parent[node] != node) node = parent[node] = parent[parent[node]];
        answer[i] = value[node];
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, start;
    cin >> n >> start;
    vector<int> perf(n);
    for (int& p : perf) cin >> p;
    for (int v : ratingsWithoutOne(start, perf)) cout << v << ' ';
    cout << '\n';
    return 0;
}
