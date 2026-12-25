#include <bits/stdc++.h>
using namespace std;

// c[i] is the design at place i + 1, queries holds {a, b}. Return one count a query.
vector<long long> closePairs(int n, int d, const vector<int>& c, const vector<pair<int, int>>& queries) {
    vector<vector<int>> places(100001);
    for (int i = 0; i < n; i++) places[c[i]].push_back(i + 1);
    unordered_map<long long, long long> seen;
    vector<long long> answer;
    for (auto [a, b] : queries) {
        long long key = min(a, b) * 1000000LL + std::max(a, b);
        if (!seen.count(key)) {
            const vector<int>* small = &places[a];
            const vector<int>* big = &places[b];
            if (small->size() > big->size()) swap(small, big);
            long long total = 0;
            for (int p : *small)
                total += upper_bound(big->begin(), big->end(), p + d) - lower_bound(big->begin(), big->end(), p - d);
            seen[key] = total;  // viz: count
        }
        answer.push_back(seen[key]);  // viz: say
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, d;
    cin >> n >> q >> d;
    vector<int> c(n);
    for (int& x : c) cin >> x;
    vector<pair<int, int>> queries(q);
    for (auto& p : queries) cin >> p.first >> p.second;
    for (long long a : closePairs(n, d, c, queries)) cout << a << '\n';
    return 0;
}
