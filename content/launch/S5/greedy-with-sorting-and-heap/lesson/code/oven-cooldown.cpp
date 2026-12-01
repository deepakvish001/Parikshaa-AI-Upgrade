#include <bits/stdc++.h>
using namespace std;

// One oven bakes 1 tray per slot. Trays of the same kind need at least k other
// slots between them. Find the fewest slots, and so the idle slots.
// Heap way: each slot, bake the ready kind with the most trays left.
// Count way: f = the largest count, m = kinds with count f;
// slots = max(total, (f - 1) * (k + 1) + m).
unsigned long long seed = 9;
int rnd(int lo, int hi) {
    seed = (seed * 1103515245ULL + 12345ULL) % 2147483648ULL;
    return lo + (int)(seed % (unsigned long long)(hi - lo + 1));
}

string simulate(const string& trays, int k) {
    map<char, int> cnt;
    for (char c : trays) cnt[c]++;
    priority_queue<pair<int, int>> ready;  // (trays left, -kind): most left first, then the smaller letter
    for (auto [c, x] : cnt) ready.push({x, -c});
    queue<array<int, 3>> cooling;          // (ready at slot, trays left, kind)
    string plan;
    for (int slot = 0; !ready.empty() || !cooling.empty(); slot++) {
        while (!cooling.empty() && cooling.front()[0] <= slot) {
            ready.push({cooling.front()[1], -cooling.front()[2]});
            cooling.pop();
        }
        if (ready.empty()) { plan += '_'; continue; }  // nothing may bake: idle
        auto [left, negKind] = ready.top();
        ready.pop();
        plan += (char)(-negKind);
        if (left > 1) cooling.push({slot + k + 1, left - 1, -negKind});
    }
    return plan;
}

long long byCount(const string& trays, int k) {
    map<char, int> cnt;
    for (char c : trays) cnt[c]++;
    int f = 0, m = 0;
    for (auto [c, x] : cnt) f = max(f, x);
    for (auto [c, x] : cnt) m += x == f;
    return max((long long)trays.size(), (long long)(f - 1) * (k + 1) + m);
}

int main() {
    vector<pair<string, int>> cases = {{"AAAAABBBCC", 2}, {"AAAABBBBCCDE", 2}, {"AAAABBBB", 3}};
    for (auto& [trays, k] : cases) {
        string plan = simulate(trays, k);
        cout << trays << " k=" << k << ": " << plan << "  slots " << plan.size()
             << ", idle " << plan.size() - trays.size() << ", by count " << byCount(trays, k) << "\n";
    }
    int tests = 3000, same = 0;
    for (int t = 0; t < tests; t++) {
        int n = rnd(1, 30), kinds = rnd(1, 5), k = rnd(0, 4);
        string s;
        for (int i = 0; i < n; i++) s += (char)('A' + rnd(0, kinds - 1));
        if ((long long)simulate(s, k).size() == byCount(s, k)) same++;
    }
    cout << "random tests: " << same << " of " << tests << " heap = count\n";
}
