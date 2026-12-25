#include <bits/stdc++.h>
using namespace std;

const long long LOW = -(1LL << 60);
struct Node {
    int child[2] = {0, 0};
    long long top = LOW;
};
void insertKey(vector<Node>& trie, int key, long long value) {
    int node = 1;
    trie[node].top = max(trie[node].top, value);
    for (int bit = 19; bit >= 0; bit--) {
        int side = key >> bit & 1;
        if (!trie[node].child[side]) {
            trie[node].child[side] = trie.size();
            trie.push_back(Node());
        }
        node = trie[node].child[side];
        trie[node].top = max(trie[node].top, value);
    }
}
// x and v are 0-based. Return the largest money from lucky bundles.
long long bestSale(int n, int k, const vector<int>& x, const vector<int>& v) {
    vector<Node> trie(2);
    insertKey(trie, 0, 0);
    int prefix = 0;
    long long money = 0, best = 0;
    for (int i = 0; i < n; i++) {
        prefix ^= x[i];
        money += v[i];
        int node = 1;
        long long found = LOW;
        for (int bit = 19; bit >= 0 && node; bit--) {
            int side = prefix >> bit & 1;
            if (k >> bit & 1) {
                node = trie[node].child[side ^ 1];
            } else {
                int other = trie[node].child[side ^ 1];
                if (other) found = max(found, trie[other].top);
                node = trie[node].child[side];
            }
        }
        if (node && k == 0) found = max(found, trie[node].top);
        if (money + found > best) best = money + found;  // viz: sell
        insertKey(trie, prefix, best - money);  // viz: store
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> x(n), v(n);
    for (int& t : x) cin >> t;
    for (int& t : v) cin >> t;
    cout << bestSale(n, k, x, v) << '\n';
    return 0;
}
