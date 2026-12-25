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
    vector<long long> places = x;
    places.push_back(sa);
    places.push_back(sb);
    sort(places.begin(), places.end());
    places.erase(unique(places.begin(), places.end()), places.end());
    auto index = [&](long long v) { return (int)(lower_bound(places.begin(), places.end(), v) - places.begin()); };
    Side aLast(places, q), bLast(places, p);
    aLast.put(index(sb), p * llabs(x[0] - sa));
    bLast.put(index(sa), q * llabs(x[0] - sb));
    long long prev = x[0];
    for (size_t i = 1; i < x.size(); i++) {
        long long now = x[i];
        int at = index(now);
        long long toB = aLast.reach(at), toA = bLast.reach(at);
        aLast.extra += p * llabs(now - prev);
        bLast.extra += q * llabs(now - prev);
        bLast.put(index(prev), toB);
        aLast.put(index(prev), toA);
        prev = now;  // viz: serve
    }
    return std::min(aLast.best + aLast.extra, bLast.best + bLast.extra);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long sa, sb, p, q;
    cin >> n >> sa >> sb >> p >> q;
    vector<long long> x(n);
    for (auto& v : x) cin >> v;
    cout << cheapestFuel(sa, sb, p, q, x) << '\n';
    return 0;
}
