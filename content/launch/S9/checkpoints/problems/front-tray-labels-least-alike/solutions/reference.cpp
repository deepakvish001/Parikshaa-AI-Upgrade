#include <bits/stdc++.h>
using namespace std;

// w is the list of labels. Return the smallest risk for m = 1..n.
vector<long long> trayCosts(const vector<string>& w) {
    vector<array<int, 26>> child(1);
    child[0].fill(0);
    vector<int> ends(1, 0);
    for (const string& word : w) {
        int node = 0;
        for (char ch : word) {
            int letter = ch - 'a';
            if (!child[node][letter]) {
                child[node][letter] = child.size();
                child.emplace_back();
                child.back().fill(0);
                ends.push_back(0);
            }
            node = child[node][letter];
        }
        ends[node]++;
    }
    vector<vector<long long>> cost(child.size());
    for (int node = child.size() - 1; node >= 0; node--) {
        vector<long long> merged(ends[node], 0);
        for (int c : child[node]) {
            if (!c) continue;
            merged.insert(merged.end(), cost[c].begin(), cost[c].end());
            vector<long long>().swap(cost[c]);
        }
        sort(merged.begin(), merged.end());
        if (node)
            for (size_t i = 0; i < merged.size(); i++) merged[i] += i;
        cost[node] = move(merged);  // viz: node
    }
    vector<long long> answer;
    long long total = 0;
    for (long long v : cost[0]) {
        total += v;
        answer.push_back(total);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> w(n);
    for (string& s : w) cin >> s;
    for (long long v : trayCosts(w)) cout << v << ' ';
    cout << '\n';
    return 0;
}
