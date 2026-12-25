#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;
typedef vector<vector<long long>> Grid;

Grid multiply(const Grid& x, const Grid& y) {
    Grid out(x.size(), vector<long long>(y[0].size(), 0));
    for (size_t i = 0; i < x.size(); i++)
        for (size_t k = 0; k < y.size(); k++)
            for (size_t j = 0; j < y[0].size(); j++) out[i][j] = (out[i][j] + x[i][k] * y[k][j]) % M;
    return out;
}

Grid add(Grid x, const Grid& y) {
    for (size_t i = 0; i < x.size(); i++)
        for (size_t j = 0; j < x[i].size(); j++) x[i][j] = (x[i][j] + y[i][j]) % M;
    return x;
}

pair<long long, long long> nightTotals(long long D, int A, vector<pair<long long, int>> fixed) {
    // TODO: your code here
    return {0, 0};
}

int main() {
    // read the input, solve, print
    return 0;
}
