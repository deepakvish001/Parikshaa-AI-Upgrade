#include <bits/stdc++.h>
using namespace std;

// buffer[j] is the spare time after flight j+1. Each query is {i, d}, i from 1. Return {late flights, total minutes}.
vector<pair<long long, long long>> knockOn(int n, const vector<int>& buffer, const vector<pair<int, int>>& queries) {
    vector<long long> before(n, 0), running(n + 1, 0);
    for (int j = 1; j < n; j++) before[j] = before[j - 1] + buffer[j - 1];
    for (int j = 0; j < n; j++) running[j + 1] = running[j] + before[j];
    vector<pair<long long, long long>> answers;
    for (auto [i, d] : queries) {
        int first = i - 1;
        int stop = lower_bound(before.begin() + first, before.end(), before[first] + d) - before.begin();
        long long late = stop - first;
        long long total = late * (d + before[first]) - (running[stop] - running[first]);  // viz: ask
        answers.push_back({late, (int)total});
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> buffer(n - 1);
    for (int& x : buffer) cin >> x;
    vector<pair<int, int>> queries(q);
    for (auto& [i, d] : queries) cin >> i >> d;
    for (auto [late, total] : knockOn(n, buffer, queries)) cout << late << ' ' << total << '\n';
    return 0;
}
