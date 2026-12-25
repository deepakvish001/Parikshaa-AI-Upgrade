#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// weights[j] belongs to letter j. Return t.size() + 1 numbers, modulo 1000000007.
vector<long long> moreKeys(const vector<int>& weights, const string& w, const string& t) {
    long long total = 0;
    for (int c : weights) total += c;
    vector<long long> cost;
    for (int c : weights) {
        long long inverse = 1, rest = c, e = MOD - 2;
        for (; e; e >>= 1, rest = rest * rest % MOD)
            if (e & 1) inverse = inverse * rest % MOD;
        cost.push_back(total * inverse % MOD);
    }
    int m = w.size();
    vector<int> fail(m + 1, 0);
    vector<long long> head(m + 1, 0);
    long long product = 1;
    int state = 0;
    for (int i = 1; i <= m; i++) {
        if (i > 1) {
            while (state && w[i - 1] != w[state]) state = fail[state];
            if (w[i - 1] == w[state]) state++;
            fail[i] = state;
        }
        product = product * cost[w[i - 1] - 'a'] % MOD;
        head[i] = (head[fail[i]] + product) % MOD;  // viz: prefix
    }
    vector<long long> answers = {head[m]};
    state = 0;
    for (char letter : t) {
        if (state < m) {
            while (state && letter != w[state]) state = fail[state];
            if (letter == w[state]) state++;
        }
        answers.push_back((head[m] - (head[state] - head[fail[state]]) + 2 * MOD) % MOD);  // viz: typed
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<int> weights(k);
    for (auto& c : weights) cin >> c;
    string w, t;
    cin >> w >> t;
    for (long long x : moreKeys(weights, w, t)) cout << x << ' ';
    cout << '\n';
    return 0;
}
