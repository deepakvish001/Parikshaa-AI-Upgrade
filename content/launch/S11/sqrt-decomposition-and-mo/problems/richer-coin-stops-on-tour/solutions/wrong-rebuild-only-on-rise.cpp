#include <bits/stdc++.h>
using namespace std;

// Event i is (type[i], a[i], b[i]) as in the input, trays counted from 1. Return the stops of each walk.
vector<int> countStops(vector<int> value, const vector<int>& type, const vector<int>& a, const vector<int>& b) {
    int n = value.size();
    int width = (int)sqrt((double)n) + 1;
    vector<vector<int>> chains((n - 1) / width + 1);
    vector<int> out;
    auto rebuild = [&](int k) {
        chains[k].clear();
        int top = 0;
        for (int i = k * width; i < min(n, (k + 1) * width); i++) {
            if (value[i] > top) {
                top = value[i];
                chains[k].push_back(top);
            }
        }
    };
    for (int k = 0; k < (int)chains.size(); k++) rebuild(k);
    for (size_t e = 0; e < type.size(); e++) {
        if (type[e] == 1) {
            int x = a[e] - 1, y = b[e];
            bool rise = y > value[x];
            value[x] = y;
            if (rise) rebuild(x / width);
        } else {
            int low = a[e] - 1, high = b[e] - 1;
            int first = low / width, last = high / width;
            int top = 0, stops = 0;
            auto scan = [&](int from, int to) {
                for (int i = from; i < to; i++) {
                    if (value[i] > top) {
                        top = value[i];
                        stops++;
                    }
                }
            };
            scan(low, first == last ? high + 1 : (first + 1) * width);
            if (first != last) {
                for (int k = first + 1; k < last; k++) {
                    const vector<int>& chain = chains[k];
                    if (chain.back() > top) {
                        stops += chain.end() - upper_bound(chain.begin(), chain.end(), top);
                        top = chain.back();
                    }
                }
                scan(last * width, high + 1);
            }
            out.push_back(stops);  // viz: walk
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> value(n), type(q), a(q), b(q);
    for (int& v : value) cin >> v;
    for (int i = 0; i < q; i++) cin >> type[i] >> a[i] >> b[i];
    for (int v : countStops(value, type, a, b)) cout << v << '\n';
    return 0;
}
