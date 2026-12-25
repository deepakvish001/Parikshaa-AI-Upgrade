#include <bits/stdc++.h>
using namespace std;

// Return the square of the j-th hole for every j in js.
vector<long long> holePositions(int w, int k, vector<int> p, const vector<long long>& js) {
    sort(p.begin(), p.end());
    long long m = p.size();
    vector<long long> squares;
    for (long long j : js) {
        long long piece = (j - 1) / m, at = (j - 1) % m, square;
        if (piece % 2 == 0) {
            square = piece * w + p[at];  // viz: straight
        } else {
            square = piece * w + w + 1 - p[m - 1 - at];  // viz: mirror
        }
        squares.push_back((int)square);
    }
    return squares;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int w, k, m, q;
    cin >> w >> k >> m >> q;
    vector<int> p(m);
    for (int& v : p) cin >> v;
    vector<long long> js(q);
    for (long long& v : js) cin >> v;
    for (long long v : holePositions(w, k, p, js)) cout << v << '\n';
    return 0;
}
