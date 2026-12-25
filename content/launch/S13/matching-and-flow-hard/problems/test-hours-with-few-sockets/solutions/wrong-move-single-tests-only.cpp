#include <bits/stdc++.h>
using namespace std;

struct Planner {
    int nodes, hours;
    vector<pair<int, int>> ends;
    vector<vector<int>> at;  // the test of a node in an hour, -1 for none
    vector<int> hour, load;

    vector<int> chain(int node, int p, int q) {
        vector<int> path;
        int t = at[node][p];
        while (t >= 0) {
            path.push_back(t);
            node = ends[t].first + ends[t].second - node;
            swap(p, q);
            t = at[node][p];
        }
        return path;
    }

    void turn(const vector<int>& path, int p, int q) {
        for (int t : path) {
            at[ends[t].first][hour[t]] = at[ends[t].second][hour[t]] = -1;
            load[hour[t]]--;
        }
        for (int t : path) {
            hour[t] = p + q - hour[t];
            at[ends[t].first][hour[t]] = at[ends[t].second][hour[t]] = t;
            load[hour[t]]++;
        }
    }

    int freeHour(int node) {
        int h = 1;
        while (at[node][h] != -1) h++;
        return h;
    }
};

// tests: (chemist, machine), numbered from 1. Return {hours, hour of each test}.
pair<int, vector<int>> planTests(int a, int b, int k, const vector<pair<int, int>>& tests) {
    int total = tests.size();
    Planner s;
    s.nodes = a + b;
    vector<int> degree(a + b, 0);
    for (auto [u, v] : tests) {
        s.ends.push_back({u - 1, a + v - 1});
        degree[u - 1]++;
        degree[a + v - 1]++;
    }
    int hours = max(*max_element(degree.begin(), degree.end()), (total + k - 1) / k);
    s.hours = hours;
    s.at.assign(a + b, vector<int>(hours + 1, -1));
    s.hour.assign(total, 0);
    s.load.assign(hours + 1, 0);
    for (int i = 0; i < total; i++) {
        auto [u, v] = s.ends[i];
        int p = s.freeHour(u), q = s.freeHour(v);
        if (s.at[v][p] != -1) s.turn(s.chain(v, p, q), p, q);
        s.hour[i] = p;
        s.at[u][p] = s.at[v][p] = i;
        s.load[p]++;  // viz: place
    }
    int q = 1;
    for (int p = 1; p <= hours; p++) {
        for (q = 1; q <= hours && s.load[p] > k; q++) {
            if (s.load[q] >= k) continue;
            for (int node = 0; node < s.nodes; node++) {
                if (s.at[node][p] < 0 || s.at[node][q] != -1) continue;
                vector<int> path = s.chain(node, p, q);
                if (path.size() == 1) {
                    s.turn(path, p, q);  // viz: move
                    if (s.load[p] == k || s.load[q] == k) break;
                }
            }
        }
    }
    return {hours, s.hour};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b, e, k;
    cin >> a >> b >> e >> k;
    vector<pair<int, int>> tests(e);
    for (auto& [u, v] : tests) cin >> u >> v;
    auto [hours, hour] = planTests(a, b, k, tests);
    cout << hours << '\n';
    for (int i = 0; i < e; i++) cout << hour[i] << (i + 1 < e ? ' ' : '\n');
    return 0;
}
