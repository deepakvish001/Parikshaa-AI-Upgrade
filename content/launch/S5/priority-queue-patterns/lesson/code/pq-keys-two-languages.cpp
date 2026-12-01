#include <bits/stdc++.h>
using namespace std;

int main() {
    // 1. pair is compared first value, then second: a max-heap of pairs.
    priority_queue<pair<int, int>> mx;
    for (auto p : vector<pair<int, int>>{{3, 1}, {5, 0}, {5, 2}, {1, 9}}) mx.push(p);
    cout << "max-heap of pairs:";
    while (!mx.empty()) { cout << " (" << mx.top().first << "," << mx.top().second << ")"; mx.pop(); }
    cout << "\n";

    // 2. A min-heap of tuples with greater<>; times need long long (above 2^31 - 1).
    priority_queue<tuple<long long, int, int>, vector<tuple<long long, int, int>>, greater<>> ev;
    ev.push({4000000000LL, 1, 7});
    ev.push({3000000000LL, 0, 2});
    ev.push({4000000000LL, 0, 5});
    ev.push({5, 2, 1});
    cout << "events by (time, type, id):";
    while (!ev.empty()) {
        auto [t, ty, id] = ev.top();
        ev.pop();
        cout << " (" << t << "," << ty << "," << id << ")";
    }
    cout << "\n";

    // 3. Why a comparator must not subtract: the int difference wraps round.
    int a = 2000000000, b = -2000000000;
    int wrapped = (int)((unsigned)a - (unsigned)b);  // what a 32-bit a - b gives
    int safe = (a > b) - (a < b);                    // like Integer.compare(a, b)
    cout << "a - b as int: " << wrapped << " (says a < b: wrong)\n";
    cout << "safe compare: " << safe << " (a > b: right)\n";
}
