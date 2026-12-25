#include <bits/stdc++.h>
using namespace std;

struct Matrix {
    long long m00, m01, m10, m11;
};

Matrix join(const Matrix& p, const Matrix& r) {
    return {min(p.m00 + r.m00, p.m01 + r.m10), min(p.m00 + r.m01, p.m01 + r.m11),
            min(p.m10 + r.m00, p.m11 + r.m10), min(p.m10 + r.m01, p.m11 + r.m11)};
}

Matrix leaf(long long letters, long long counter, long long van) {
    return {letters, letters, counter + min(letters, van), counter};
}

// changes holds {i, x, y, z} with i from 1. Return the answer after each change.
vector<long long> sortedLetters(const vector<int>& a, const vector<int>& c, const vector<int>& w, const vector<array<int, 4>>& changes) {
    int n = a.size(), size = 1;
    while (size < n) size *= 2;
    const long long far = 1000000000000000000LL;
    vector<Matrix> node(2 * size, Matrix{0, far, far, 0});
    for (int k = 0; k < n; k++) node[size + k] = leaf(a[k], c[k], w[k]);  // viz: leaf
    for (int k = size - 1; k > 0; k--) node[k] = join(node[2 * k], node[2 * k + 1]);
    vector<long long> answer;
    for (auto& change : changes) {
        int k = size + change[0] - 1;
        node[k] = leaf(change[1], change[2], change[3]);
        for (k /= 2; k > 0; k /= 2) node[k] = join(node[2 * k], node[2 * k + 1]);
        long long best = min(node[1].m00, node[1].m11);  // viz: ring
        answer.push_back(best);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), c(n), w(n);
    for (int& v : a) cin >> v;
    for (int& v : c) cin >> v;
    for (int& v : w) cin >> v;
    vector<array<int, 4>> changes(q);
    for (auto& change : changes)
        for (int& v : change) cin >> v;
    for (long long best : sortedLetters(a, c, w, changes)) cout << best << '\n';
    return 0;
}
