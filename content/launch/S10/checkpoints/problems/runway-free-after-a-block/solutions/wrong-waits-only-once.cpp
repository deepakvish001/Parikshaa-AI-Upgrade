#include <bits/stdc++.h>
using namespace std;

// a and p belong to flights 1..n; each op is {kind, x, y, z}. Return the answers of kind 2.
vector<long long> runwayFree(const vector<int>& a, const vector<int>& p, const vector<array<int, 4>>& ops) {
    int n = a.size(), size = 1;
    while (size < n) size *= 2;
    vector<long long> total(2 * size, 0), done(2 * size, 0);
    auto join = [&](int node) {
        total[node] = total[2 * node] + total[2 * node + 1];
        done[node] = max(done[2 * node] + total[2 * node + 1], done[2 * node + 1]);
    };
    for (int i = 0; i < n; i++) total[size + i] = p[i], done[size + i] = (long long)a[i] + p[i];
    for (int node = size - 1; node > 0; node--) join(node);
    vector<long long> answers;
    for (auto [kind, x, y, z] : ops) {
        if (kind == 1) {
            int node = size + x - 1;
            total[node] = z;
            done[node] = (long long)y + z;
            for (node /= 2; node > 0; node /= 2) join(node);
        } else {
            vector<int> front, back;
            for (int low = x - 1 + size, high = y + size; low < high; low /= 2, high /= 2) {
                if (low & 1) front.push_back(low++);
                if (high & 1) back.push_back(--high);
            }
            front.insert(front.end(), back.rbegin(), back.rend());
            long long free_at = z;
            long long best = z, sum = z;
            for (int node : front) sum += total[node];
            for (int node = size + y - 1; node < size + y; node++) best = done[node];
            free_at = max(sum, best);
            answers.push_back(free_at);
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), p(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> p[i];
    vector<array<int, 4>> ops(q);
    for (auto& op : ops)
        for (int& x : op) cin >> x;
    for (long long x : runwayFree(a, p, ops)) cout << x << '\n';
    return 0;
}
