#include <bits/stdc++.h>
using namespace std;

// a < b. A queue hands out the numbers in increasing order: shorter numbers first,
// and among numbers of one length, the one with the smaller start first.
// The 100000-th number has 16 digits, so long long is needed.
vector<long long> buildTokens(int a, int b, int m) {
    // Mistake: a stack instead of a queue, so the numbers come out deepest first, not smallest first.
    stack<long long> q;
    q.push(b);
    q.push(a);
    vector<long long> tokens;
    while ((int)tokens.size() < m) {
        long long x = q.top();
        q.pop();
        tokens.push_back(x);
        q.push(x * 10 + b);
        q.push(x * 10 + a);
    }
    return tokens;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int d1, d2, t;
    cin >> d1 >> d2 >> t;
    int a = min(d1, d2), b = max(d1, d2);
    vector<int> ks(t);
    int m = 0;
    for (int i = 0; i < t; i++) {
        cin >> ks[i];
        m = max(m, ks[i]);
    }
    vector<long long> tokens = buildTokens(a, b, m);
    string out;
    for (int k : ks) {
        out += to_string(tokens[k - 1]);
        out += '\n';
    }
    cout << out;
    return 0;
}
