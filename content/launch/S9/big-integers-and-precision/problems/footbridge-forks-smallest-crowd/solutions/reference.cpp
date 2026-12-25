#include <bits/stdc++.h>
using namespace std;

// parent[i] is the point before point i, for i = 2..n. Return the number as decimal text.
string smallestCrowd(int n, const vector<int>& parent) {
    vector<int> ways(n + 1, 0), head(n + 1, 0), nextKid(n + 1, 0);
    for (int v = 2; v <= n; v++) {
        ways[parent[v]]++;
        nextKid[v] = head[parent[v]];
        head[parent[v]] = v;
    }
    vector<int> least(n + 1, 0);
    for (int p = 2; p <= n; p++)
        if (!least[p])
            for (int m = p; m <= n; m += p)
                if (!least[m]) least[m] = p;
    vector<int> used(n + 1, 0), best(n + 1, 0), todo = {1};
    while (!todo.empty()) {
        int item = todo.back();
        todo.pop_back();
        bool leaving = item < 0;
        int v = abs(item);
        for (int c = ways[v]; c > 1; c /= least[c]) {
            int p = least[c];
            used[p] += leaving ? -1 : 1;
            best[p] = max(best[p], used[p]);
        }
        if (!leaving) {
            todo.push_back(-v);  // viz: enter
            for (int k = head[v]; k; k = nextKid[k]) todo.push_back(k);
        }
    }
    const unsigned long long BASE = 1000000000ULL;
    vector<unsigned long long> big = {1};
    unsigned long long chunk = 1;
    auto multiply = [&](unsigned long long factor) {
        unsigned long long carry = 0;
        for (auto& limb : big) {
            unsigned long long cur = limb * factor + carry;
            limb = cur % BASE;
            carry = cur / BASE;
        }
        while (carry) {
            big.push_back(carry % BASE);
            carry /= BASE;
        }
    };
    for (int p = 2; p <= n; p++)
        for (int i = 0; i < best[p]; i++) {
            if (chunk * p > BASE) {
                multiply(chunk);
                chunk = 1;
            }
            chunk *= p;
        }
    multiply(chunk);
    string text = to_string(big.back());
    for (int j = (int)big.size() - 2; j >= 0; j--) {
        string part = to_string(big[j]);
        text += string(9 - part.size(), '0') + part;
    }
    return text;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    cout << smallestCrowd(n, parent) << '\n';
    return 0;
}
