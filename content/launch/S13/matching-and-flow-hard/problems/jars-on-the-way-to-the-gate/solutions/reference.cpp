#include <bits/stdc++.h>
using namespace std;

int top(vector<int>& boss, int v) {
    while (boss[v] != v) {
        boss[v] = boss[boss[v]];
        v = boss[v];
    }
    return v;
}

// Rooms are 1..n and index 0 of each vector is not used. Return one answer for each plan.
vector<long long> withoutJar(const vector<int>& parent, const vector<int>& jars, const vector<int>& chemists,
                             const vector<int>& plans) {
    int n = parent.size() - 1;
    vector<long long> shortBy(n + 1, 0);
    vector<int> rooms(n + 1, 1), boss(n + 1);
    vector<char> done(n + 1, 0);
    done[0] = 1;
    priority_queue<tuple<double, int, int>> heap;  // the average shortage, the top room, the number of rooms
    for (int v = 0; v <= n; v++) boss[v] = v;
    for (int v = 1; v <= n; v++) {
        shortBy[v] = chemists[v] - jars[v];
        heap.push({(double)shortBy[v], v, 1});
    }
    vector<long long> lack{0}, size{0};
    vector<double> average;  // minus the average, so it only grows
    while (!heap.empty()) {
        auto [value, v, k] = heap.top();
        heap.pop();
        if (boss[v] != v || done[v] || rooms[v] != k) continue;
        int up = top(boss, parent[v]);
        if (done[up]) {
            done[v] = 1;  // viz: finish
            average.push_back(-value);
            lack.push_back(lack.back() + shortBy[v]);
            size.push_back(size.back() + k);
        } else {
            boss[v] = up;
            rooms[up] += k;
            shortBy[up] += shortBy[v];  // viz: join
            heap.push({(double)shortBy[up] / rooms[up], up, rooms[up]});
        }
    }
    vector<long long> answer;
    for (int t : plans) {
        int c = lower_bound(average.begin(), average.end(), -(double)t) - average.begin();
        answer.push_back(lack[c] - t * size[c]);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), jars(n + 1, 0), chemists(n + 1, 0), plans(q);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 1; i <= n; i++) cin >> jars[i];
    for (int i = 1; i <= n; i++) cin >> chemists[i];
    for (auto& t : plans) cin >> t;
    for (long long x : withoutJar(parent, jars, chemists, plans)) cout << x << '\n';
    return 0;
}
