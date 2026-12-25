#include <bits/stdc++.h>
using namespace std;

const int M = 1000000007;

vector<int> totalScores(const vector<int>& queries) {
    int top = 0;
    for (int n : queries) top = n > top ? n : top;
    top += 2;
    vector<int> bell(1, 1), row(1, 1);
    for (int i = 0; i < top; i++) {
        bell.push_back(row.back());
        vector<int> next(1, row.back());
        for (int x : row) next.push_back((unsigned)next.back() + (unsigned)x);
        row = next;  // viz: row
    }
    vector<int> out;
    for (int n : queries) out.push_back((((unsigned)bell[n + 2] % M) + 2LL * M - 2LL * ((unsigned)bell[n + 1] % M)) % M);  // viz: answer
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> queries(q);
    for (int& x : queries) cin >> x;
    for (int v : totalScores(queries)) cout << v << '\n';
    return 0;
}
