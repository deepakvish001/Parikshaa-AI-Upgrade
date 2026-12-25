#include <bits/stdc++.h>
using namespace std;

// Return at most K turns.
vector<int> stampRing(int m, const vector<int>& p, int K) {
    int n = p.size();
    int rounds = (int)ceil((double)m / n * log((double)n));
    long long x = 20011;
    while (true) {
        vector<char> done(m, 0);
        vector<int> turns;
        for (int r = 0; r < rounds; r++) {
            x = x * 48271 % 2147483647;
            int t = x % m;
            turns.push_back(t);  // viz: chance
            for (int tooth : p) done[(tooth + t) % m] = 1;
        }
        int peg = 0;
        while (peg < m && done[peg]) peg++;
        while (peg < m && (int)turns.size() < K) {
            int t = (peg - p[0] + m) % m;
            turns.push_back(t);  // viz: repair
            for (int tooth : p) done[(tooth + t) % m] = 1;
            while (peg < m && done[peg]) peg++;
        }
        if (peg == m) return turns;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n, K;
    cin >> m >> n >> K;
    vector<int> p(n);
    for (int& tooth : p) cin >> tooth;
    vector<int> turns = stampRing(m, p, K);
    string out = to_string(turns.size()) + "\n";
    for (int t : turns) out += to_string(t) + ' ';
    out.back() = '\n';
    cout << out;
    return 0;
}
