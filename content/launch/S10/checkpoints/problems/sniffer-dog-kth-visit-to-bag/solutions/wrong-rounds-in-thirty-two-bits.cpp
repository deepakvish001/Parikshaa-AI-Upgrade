#include <bits/stdc++.h>
using namespace std;

// Each query is {n, s, p, k}. Return the second of the k-th sniff for each.
vector<long long> sniffTimes(const vector<array<long long, 4>>& queries) {
    vector<long long> answers;
    for (const auto& [n, s, p, k] : queries) {
        if (n == 1) {
            answers.push_back(k - 1);
            continue;
        }
        long long period = 2 * (n - 1);
        long long a = (p - 1 - (s - 1) + period) % period;
        long long b = (period - (p - 1) - (s - 1) + period) % period;  // viz: offsets
        if (a > b) swap(a, b);
        long long size = a == b ? 1 : 2;
        long long offset = (k - 1) % size == 0 ? a : b;
        answers.push_back((int)((int)((k - 1) / size) * (int)period) + offset);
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
        for (auto& value : query) cin >> value;
    for (long long answer : sniffTimes(queries)) cout << answer << '\n';
    return 0;
}
