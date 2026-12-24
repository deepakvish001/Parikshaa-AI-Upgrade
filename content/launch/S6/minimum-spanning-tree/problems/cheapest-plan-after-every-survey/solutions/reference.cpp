#include <bits/stdc++.h>
using namespace std;

int findRoot(vector<int>& parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

// Each report is {u, v, c}. Return one answer for each report.
vector<long long> afterReports(int n, const vector<array<int, 3>>& reports) {
    vector<array<int, 3>> kept, chosen;
    vector<int> parent(n + 1);
    vector<long long> answers;
    for (auto& r : reports) {
        array<int, 3> road = {r[2], r[0], r[1]};
        kept.insert(upper_bound(kept.begin(), kept.end(), road), road);
        iota(parent.begin(), parent.end(), 0);
        chosen.clear();
        long long total = 0;
        for (auto& e : kept) {
            int a = findRoot(parent, e[1]), b = findRoot(parent, e[2]);
            if (a != b) {
                parent[a] = b;
                total += e[0];
                chosen.push_back(e);
            }
        }
        kept = chosen;
        answers.push_back((int)kept.size() == n - 1 ? total : -1);  // viz: report
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 3>> reports(q);
    for (auto& r : reports) cin >> r[0] >> r[1] >> r[2];
    for (long long a : afterReports(n, reports)) cout << a << '\n';
    return 0;
}
