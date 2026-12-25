#include <bits/stdc++.h>
using namespace std;

const int V = 10001;
const int S = 100;

struct Table {
    vector<int> one = vector<int>(V, 0), block = vector<int>(V / S + 1, 0);
    void put(int v, int by) {
        one[v] += by;
        block[v / S] += by;
    }
    int above(int t) const {
        int s = 0, cut = t / S;
        for (int b = cut + 1; b <= (V - 1) / S; b++) s += block[b];
        for (int v = t + 1; v < min(V, (cut + 1) * S); v++) s += one[v];
        return s;
    }
    int below(int t) const {
        int s = 0, cut = t / S;
        for (int b = 0; b < cut; b++) s += block[b];
        for (int v = cut * S; v < t; v++) s += one[v];
        return s;
    }
};

// value[v] is the coin of hall v (value[0] is unused). Corridor i goes from[i] -> to[i]; change j is (x[j], w[j]).
vector<long long> risingCounts(vector<int> value, const vector<int>& from, const vector<int>& to, const vector<int>& x, const vector<int>& w) {
    // TODO: your code here
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
