#include <algorithm>
#include <deque>
#include <iostream>
#include <utility>
#include <vector>
using namespace std;

// Write the class SpreadMeter here: SpreadMeter(int k), operator()(int x) and operator()() const.
class SpreadMeter {
public:
    SpreadMeter(int k) {}
    long long operator()(int x) { return 0; }
    int operator()() const { return 0; }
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
