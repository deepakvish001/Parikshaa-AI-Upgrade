#include <bits/stdc++.h>
using namespace std;

static long long commonDivisor(long long x, long long y) {
    while (y) {
        long long t = x % y;
        x = y;
        y = t;
    }
    return x;
}

static bool isSquare(long long x) {
    long long r = llroundl(sqrtl((long double)x));
    return r * r == x;
}

long long squareSelections(const vector<long long>& a) {
    vector<long long> base, todo = a;
    while (!todo.empty()) {
        long long x = todo.back();
        todo.pop_back();
        if (x == 1) continue;
        bool split = false;
        for (size_t i = 0; i < base.size(); i++) {
            long long b = base[i], g = commonDivisor(x, b);
            if (g == 1) continue;
            base.erase(base.begin() + i);
            todo.push_back(g);
            todo.push_back(b / g);
            todo.push_back(x / g);  // viz: split
            split = true;
            break;
        }
        if (!split) base.push_back(x);
    }
    vector<long long> columns;
    for (long long b : base)
        if (!isSquare(b)) columns.push_back(b);
    const int W = 1600;
    map<int, bitset<W>> pivots;
    for (long long x : a) {
        bitset<W> row;
        for (size_t k = 0; k < columns.size(); k++)
            while (x % columns[k] == 0) {
                x /= columns[k];
                row.flip(k);
            }
        for (int k = (int)columns.size() - 1; k >= 0; k--) {
            if (!row[k]) continue;
            auto it = pivots.find(k);
            if (it == pivots.end()) {
                pivots[k] = row;  // viz: row
                break;
            }
            row ^= it->second;
        }
    }
    long long ways = 1;
    for (size_t i = pivots.size(); i < a.size(); i++) ways = ways * 2 % 1000000007;
    return (ways + 1000000006) % 1000000007;
}

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << squareSelections(a) << '\n';
    return 0;
}
