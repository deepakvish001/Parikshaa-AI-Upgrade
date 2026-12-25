#include <algorithm>
#include <deque>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

class SpreadMeter {
    int k;
    int taken = 0;
    deque<pair<int, int>> high, low;

public:
    SpreadMeter(int k) : k(k) {}

    long long operator()(int x) {
        ++taken;
        high.push_back({taken, x});
        if (static_cast<int>(high.size()) > k) high.pop_front();
        long long top = high.front().second, bottom = top;
        for (const auto& p : high) {
            top = max<long long>(top, p.second);
            bottom = min<long long>(bottom, p.second);
        }
        return top - bottom;
    }

    int operator()() const {
        return taken;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    cin >> m >> q;
    vector<SpreadMeter> meters;
    for (int i = 0; i < m; i++) {
        int k;
        cin >> k;
        meters.push_back(SpreadMeter(k));
    }
    while (q--) {
        int kind, i;
        cin >> kind >> i;
        SpreadMeter& meter = meters[i - 1];
        if (kind == 1) {
            int x;
            cin >> x;
            cout << meter(x) << '\n';
        } else if (kind == 2) {
            const SpreadMeter& view = meter;
            cout << view() << '\n';
        } else {
            int j;
            cin >> j;
            meters[j - 1] = meter;
        }
    }
    long long total = 0;
    for (const SpreadMeter& s : meters) total += s();
    cout << total << '\n';
    return 0;
}
