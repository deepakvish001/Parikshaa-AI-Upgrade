#include <bits/stdc++.h>
using namespace std;

struct Lane { int u, v, s; };

int findRoot(vector<int>& root, int x) {
    while (root[x] != x) x = root[x] = root[root[x]];
    return x;
}

long long delivered(int n, int x, const vector<int>& a, const vector<int>& b, const vector<Lane>& lanes) {
    vector<int> root(n);
    for (int i = 0; i < n; i++) root[i] = i;
    for (const Lane& l : lanes)
        if (l.s <= x) root[findRoot(root, l.u - 1)] = findRoot(root, l.v - 1);
    vector<long long> porters(n, 0), wanted(n, 0);
    for (int i = 0; i < n; i++) {
        porters[findRoot(root, i)] += a[i];
        wanted[findRoot(root, i)] += b[i];
    }
    long long total = 0, gain = 0;
    for (int i = 0; i < n; i++) total += min(porters[i], wanted[i]);
    for (const Lane& l : lanes) {
        int g = findRoot(root, l.u - 1), h = findRoot(root, l.v - 1);
        if (g == h) continue;
        long long more = min(porters[g] + porters[h], wanted[g] + wanted[h]) - min(porters[g], wanted[g]) - min(porters[h], wanted[h]);
        gain = max(gain, more);
    }
    return total + gain;  // viz: count
}

int leastStamina(int n, int p, const vector<int>& a, const vector<int>& b, const vector<array<int, 3>>& raw) {
    vector<Lane> lanes;
    vector<int> values = {0};
    for (const auto& r : raw) {
        lanes.push_back({r[0], r[1], r[2]});
        values.push_back(r[2]);
    }
    sort(values.begin(), values.end());
    int low = 0, high = values.size();
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (delivered(n, values[mid], a, b, lanes) >= p) high = mid;
        else low = mid + 1;
    }
    return low < (int)values.size() ? values[low] : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, p;
    cin >> n >> m >> p;
    vector<int> a(n), b(n);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    vector<array<int, 3>> lanes(m);
    for (auto& l : lanes) cin >> l[0] >> l[1] >> l[2];
    cout << leastStamina(n, p, a, b, lanes) << '\n';
    return 0;
}
