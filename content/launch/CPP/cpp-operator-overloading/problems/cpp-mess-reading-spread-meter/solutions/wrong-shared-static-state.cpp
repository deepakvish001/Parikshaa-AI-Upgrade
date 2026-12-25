#include <algorithm>
#include <deque>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

class SpreadMeter {
    int k;
    inline static int taken = 0;
    inline static deque<pair<int, int>> high, low;

public:
    SpreadMeter(int k) : k(k) {}

    long long operator()(int x) {
        ++taken;
        while (!high.empty() && high.back().second <= x) high.pop_back();
        while (!low.empty() && low.back().second >= x) low.pop_back();
        high.push_back({taken, x});
        low.push_back({taken, x});
        if (high.front().first <= taken - k) high.pop_front();
        if (low.front().first <= taken - k) low.pop_front();
        return static_cast<long long>(high.front().second) - low.front().second;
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
