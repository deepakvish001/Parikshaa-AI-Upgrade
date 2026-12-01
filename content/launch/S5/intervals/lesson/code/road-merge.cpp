#include <bits/stdc++.h>
using namespace std;

// Repair stretches on a highway: [l, r] blocks the road from km l to km r.
// Sort by start. Then each stretch either joins the last block or starts a new one.
// Touching stretches (one ends at km 16, the next starts at km 16) join: no open road is left between them.
vector<pair<int, int>> mergeAll(vector<pair<int, int>> v) {
    sort(v.begin(), v.end());
    vector<pair<int, int>> res;
    for (auto [l, r] : v) {
        if (!res.empty() && l <= res.back().second)
            res.back().second = max(res.back().second, r);  // max: the new stretch may sit inside
        else
            res.push_back({l, r});
    }
    return res;
}

string show(const vector<pair<int, int>>& v) {
    string s;
    for (auto [l, r] : v) s += (s.empty() ? "" : " ") + ("[" + to_string(l) + "," + to_string(r) + "]");
    return s;
}

long long total(const vector<pair<int, int>>& v) {
    long long t = 0;
    for (auto [l, r] : v) t += r - l;
    return t;
}

unsigned long long seed = 2026;
int nxt(int m) {  // a small random generator, the same in C++ and Java
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    return (int)((seed >> 33) % m);
}

int main() {
    vector<pair<int, int>> repairs = {{12, 15}, {3, 7}, {30, 34}, {5, 9}, {16, 18}, {14, 16}, {40, 41}, {8, 10}};
    vector<pair<int, int>> sorted = repairs;
    sort(sorted.begin(), sorted.end());
    cout << "sorted: " << show(sorted) << "\n";
    vector<pair<int, int>> m = mergeAll(repairs);
    cout << "merged: " << show(m) << "\n";
    cout << m.size() << " blocks, " << total(m) << " km closed\n";

    // Check against a brute force: mark every 1 km piece [x, x + 1] that some stretch covers.
    vector<pair<int, int>> v;
    for (int i = 0; i < 2000; i++) {
        int l = nxt(5000), len = 1 + nxt(8);
        v.push_back({l, l + len});
    }
    vector<bool> cov(5100, false);
    for (auto [l, r] : v)
        for (int x = l; x < r; x++) cov[x] = true;
    long long pieces = 0, runs = 0;
    for (int x = 0; x < 5100; x++) {
        if (cov[x]) pieces++;
        if (cov[x] && (x == 0 || !cov[x - 1])) runs++;
    }
    vector<pair<int, int>> mv = mergeAll(v);
    cout << "random check: 2000 stretches, " << mv.size() << " blocks, " << total(mv) << " km; brute force: "
         << runs << " blocks, " << pieces << " km\n";
}
