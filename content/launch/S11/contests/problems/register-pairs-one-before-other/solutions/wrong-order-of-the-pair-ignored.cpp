#include <bits/stdc++.h>
using namespace std;

// c has the n customer numbers in register order. Return one answer for each (x, y) in queries.
vector<long long> countBefore(int n, const vector<int>& c, const vector<pair<int, int>>& queries) {
    vector<vector<int>> where(n + 1);
    for (int line = 0; line < n; line++) where[c[line]].push_back(line);
    unordered_map<long long, long long> known;
    vector<long long> answers;
    for (const auto& ask : queries) {
        long long key = (long long)min(ask.first, ask.second) * (n + 1) + max(ask.first, ask.second);
        auto found = known.find(key);
        if (found != known.end()) {
            answers.push_back(found->second);
            continue;
        }
        const vector<int>& first = where[ask.first];
        const vector<int>& second = where[ask.second];
        long long total = 0;
        if (first.size() <= second.size()) {
            for (int i : first)
                total += second.end() - upper_bound(second.begin(), second.end(), i);  // viz: after
        } else {
            for (int j : second)
                total += lower_bound(first.begin(), first.end(), j) - first.begin();  // viz: before
        }
        known[key] = total;
        answers.push_back(total);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> c(n);
    for (int& who : c) cin >> who;
    vector<pair<int, int>> queries(q);
    for (auto& ask : queries) cin >> ask.first >> ask.second;
    for (long long answer : countBefore(n, c, queries)) cout << answer << '\n';
    return 0;
}
