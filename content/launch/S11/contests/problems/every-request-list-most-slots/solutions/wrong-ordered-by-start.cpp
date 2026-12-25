#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;
const long long HALF = (MOD + 1) / 2;

struct Tree {
    int size = 1, depth = 0;
    vector<long long> total, lazy;
    Tree(int leaves) {
        while (size < leaves) size *= 2, depth++;
        total.assign(2 * size, 0);
        lazy.assign(2 * size, 1);
        for (int node = size; node; node /= 2) total[node] = 1;
    }
    void apply(int node, long long f) {
        total[node] = total[node] * f % MOD;
        lazy[node] = lazy[node] * f % MOD;
    }
    void push(int node) {
        if (lazy[node] == 1) return;
        apply(2 * node, lazy[node]);
        apply(2 * node + 1, lazy[node]);
        lazy[node] = 1;
    }
    // returns the sum of the leaves 0..p and halves them
    long long takeAndHalve(int p) {
        int leaf = size + p, node = 1;
        long long sum = 0;
        for (int shift = depth - 1; shift >= 0; shift--) {
            push(node);
            node = leaf >> shift;
            if (node & 1) {
                sum += total[node - 1];
                apply(node - 1, HALF);
            }
        }
        sum = (sum + total[leaf]) % MOD;
        total[leaf] = total[leaf] * HALF % MOD;
        for (node = leaf >> 1; node; node >>= 1) total[node] = (total[2 * node] + total[2 * node + 1]) % MOD;
        return sum;
    }
    void add(int p, long long value) {
        int leaf = size + p, node = 1;
        for (int shift = depth - 1; shift >= 0; shift--) {
            total[node] = (total[node] + value) % MOD;
            push(node);
            node = leaf >> shift;
        }
        total[leaf] = (total[leaf] + value) % MOD;
    }
};

// Each request is {l, r}. Return the sum of the yields of all lists, modulo 998244353.
int totalOverLists(vector<pair<int, int>> requests) {
    sort(requests.begin(), requests.end(), [](auto& a, auto& b) { return a.first < b.first; });
    
    vector<int> ends;
    for (auto& q : requests) ends.push_back(q.second);
    sort(ends.begin(), ends.end());
    ends.erase(unique(ends.begin(), ends.end()), ends.end());
    Tree tree(ends.size() + 1);
    long long answer = 0;
    for (auto [l, r] : requests) {
        long long taken = tree.takeAndHalve(lower_bound(ends.begin(), ends.end(), l) - ends.begin());
        answer = (answer + taken) % MOD;  // viz: take
        tree.add(lower_bound(ends.begin(), ends.end(), r) - ends.begin() + 1, taken * HALF % MOD);
    }
    for (size_t i = 1; i < requests.size(); i++) answer = answer * 2 % MOD;
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> requests(n);
    for (auto& [l, r] : requests) cin >> l >> r;
    cout << totalOverLists(requests) << '\n';
    return 0;
}
