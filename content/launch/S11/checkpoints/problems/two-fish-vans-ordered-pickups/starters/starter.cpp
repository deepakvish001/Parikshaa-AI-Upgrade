#include <bits/stdc++.h>
using namespace std;

const long long INF = 1000000000000000000LL;

struct Side {
    const vector<long long>& places;
    long long w, extra = 0, best = INF;
    int size;
    vector<long long> left, right;
    Side(const vector<long long>& pl, long long rate) : places(pl), w(rate), size(pl.size()), left(pl.size() + 1, INF), right(pl.size() + 1, INF) {}
    void put(int i, long long value) {
        long long stored = value - extra;
        best = std::min(best, stored);
        for (int at = i + 1; at <= size; at += at & -at) left[at] = std::min(left[at], stored - w * places[i]);
        for (int at = size - i; at <= size; at += at & -at) right[at] = std::min(right[at], stored + w * places[i]);
    }
    long long reach(int i) const {
        long long low = INF, high = INF, here = w * places[i];
        for (int at = i + 1; at > 0; at &= at - 1) low = std::min(low, left[at]);
        for (int at = size - i; at > 0; at &= at - 1) high = std::min(high, right[at]);
        return extra + std::min(low + here, high - here);
    }
};

long long cheapestFuel(long long sa, long long sb, long long p, long long q, const vector<long long>& x) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
