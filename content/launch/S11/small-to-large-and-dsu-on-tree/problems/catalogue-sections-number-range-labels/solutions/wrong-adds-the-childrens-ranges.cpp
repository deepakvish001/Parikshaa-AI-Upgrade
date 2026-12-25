#include <bits/stdc++.h>
using namespace std;

// parent[i] and num[i] are for sections 1..n (index 0 unused). Return the answers of 1..n.
vector<int> rangeCounts(int n, const vector<int>& parent, const vector<int>& num) {
    vector<unordered_set<int>> bag(n + 1);
    vector<int> ranges(n + 1, 0), answer(n);
    auto add = [&](int v, int x) {
        unordered_set<int>& s = bag[v];
        if (s.count(x)) return;
        ranges[v] += 1 - (int)s.count(x - 1) - (int)s.count(x + 1);
        s.insert(x);  // viz: pour
    };
    for (int v = n; v >= 1; v--) {
        add(v, num[v]);  // viz: own
        answer[v - 1] = ranges[v];
        if (v == 1) break;
        int p = parent[v];
        if (bag[v].size() > bag[p].size()) {
            swap(bag[v], bag[p]);
            swap(ranges[v], ranges[p]);
        }
        ranges[p] += ranges[v];
        for (int x : bag[v]) bag[p].insert(x);
        unordered_set<int>().swap(bag[v]);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0), num(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 1; i <= n; i++) cin >> num[i];
    for (int a : rangeCounts(n, parent, num)) cout << a << ' ';
    cout << '\n';
    return 0;
}
