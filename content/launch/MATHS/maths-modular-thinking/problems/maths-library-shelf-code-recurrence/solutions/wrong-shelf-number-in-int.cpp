#include <bits/stdc++.h>
using namespace std;

// Return the codes of the shelves numbered in wanted (from 1).
vector<int> shelfCodes(int m, int p, int q, int a, int b, const vector<long long>& wanted) {
    vector<int> first(m * m, -1), codes;
    int x = a, y = b;
    while (first[x * m + y] < 0) {
        first[x * m + y] = codes.size();
        codes.push_back(x);  // viz: shelf
        int z = (p * y + q * x) % m;
        x = y;
        y = z;
    }
    long long start = first[x * m + y], period = codes.size() - start;
    vector<int> out;
    for (long long n : wanted) {
        long long i = (int)n - 1;
if (i < 0) i = -i;
        if (i >= (long long)codes.size()) i = start + (i - start) % period;
        out.push_back(codes[i]);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, p, q, a, b, t;
    cin >> m >> p >> q >> a >> b >> t;
    vector<long long> wanted(t);
    for (long long& n : wanted) cin >> n;
    vector<int> out = shelfCodes(m, p, q, a, b, wanted);
    for (size_t i = 0; i < out.size(); i++) cout << out[i] << (i + 1 < out.size() ? ' ' : '\n');
    return 0;
}
