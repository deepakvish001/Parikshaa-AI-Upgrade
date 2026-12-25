#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0);
    vector<long long> lack(n + 1), rooms(n + 1, 1);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 1; i <= n; i++) {
        cin >> lack[i];
        lack[i] = -lack[i];
    }
    for (int i = 1; i <= n; i++) {
        long long d;
        cin >> d;
        lack[i] += d;
    }
    vector<tuple<double, long long, long long>> groups;
    for (int v = n; v >= 1; v--) {
        int up = parent[v];
        if (up && lack[v] * rooms[up] > lack[up] * rooms[v]) {
            lack[up] += lack[v];
            rooms[up] += rooms[v];
        } else {
            groups.push_back({-(double)lack[v] / rooms[v], lack[v], rooms[v]});
        }
    }
    sort(groups.begin(), groups.end());
    vector<long long> a{0}, b{0};
    vector<double> average;
    for (auto& [value, x, k] : groups) {
        average.push_back(value);
        a.push_back(a.back() + x);
        b.push_back(b.back() + k);
    }
    while (q--) {
        long long t;
        cin >> t;
        int c = lower_bound(average.begin(), average.end(), -(double)t) - average.begin();
        cout << a[c] - t * b[c] << '\n';
    }
}
