#include <bits/stdc++.h>
using namespace std;

// each query is {low, high, c, k}. Return one answer per query.
vector<long long> kthTickets(const vector<array<long long, 4>>& queries) {
    vector<long long> answers;
    for (const auto& query : queries) {
        long long low = query[0], high = query[1], c = query[2], k = query[3];
        vector<pair<long long, long long>> blocks;
        for (long long at = low; at <= high;) {
            long long size = at ? (at & -at) : (1LL << 60);
            if (at + size - 1 > high) size = 1LL << (long long)log2((double)(high - at + 1));
            long long start = (at ^ c) & ~(size - 1);
            blocks.push_back({start, size});  // viz: block
            at += size;
        }
        sort(blocks.begin(), blocks.end());
        for (const auto& [start, size] : blocks) {
            if (k <= size) {
                answers.push_back(start + k - 1);  // viz: found
                break;
            }
            k -= size;  // viz: skip
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<array<long long, 4>> queries(q);
    for (auto& query : queries)
        for (long long& v : query) cin >> v;
    for (long long answer : kthTickets(queries)) cout << answer << '\n';
    return 0;
}
