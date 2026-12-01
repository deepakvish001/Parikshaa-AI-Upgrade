#include <bits/stdc++.h>
using namespace std;

// Keys in both languages: the (a - b) key, ratio keys, long long sums, and which
// heap is the default.
int main() {
    // 1. Profit sums pass int quickly. Keep them in long long.
    vector<int> fee = {1000000000, 1000000000, 999999999};
    long long total = 0;
    for (int f : fee) total += f;
    cout << "total fee " << total << " > INT_MAX " << INT_MAX << ", so use a 64-bit type\n";

    // 2. The (a - b) key. With big values, a - b does not fit in 32 bits.
    int a = 2000000000, b = -2000000000;
    long long wide = (long long)a - b;
    int wrapped = (int)(uint32_t)((uint32_t)a - (uint32_t)b);  // what 32-bit math would give
    cout << "a - b in 64 bits: " << wide << ", in 32 bits: " << wrapped << "\n";
    vector<array<int, 2>> s = {{2000000000, -2000000000}, {5, 9}, {-2000000000, 2000000000}, {7, 7}};
    sort(s.begin(), s.end(), [](const array<int, 2>& x, const array<int, 2>& y) {
        return (long long)x[0] - x[1] < (long long)y[0] - y[1];  // the key in long long
    });
    cout << "sorted by a - b:";
    for (auto& x : s) cout << " (" << x[0] << "," << x[1] << ")";
    cout << "\n";

    // 3. A ratio key t / w: compare t1 * w2 with t2 * w1, in long long.
    vector<array<int, 2>> p = {{100000, 99999}, {99999, 99998}, {3, 3}};  // {t, w}
    sort(p.begin(), p.end(), [](const array<int, 2>& x, const array<int, 2>& y) {
        return (long long)x[0] * y[1] < (long long)y[0] * x[1];
    });
    cout << "sorted by t / w:";
    for (auto& x : p) cout << " (" << x[0] << "," << x[1] << ")";
    cout << "\n";

    // 4. Default heaps: C++ priority_queue is a max-heap; regret needs greater<int>.
    priority_queue<int> mx;
    priority_queue<int, vector<int>, greater<int>> mn;
    for (int x : {6, 2, 9, 4}) { mx.push(x); mn.push(x); }
    cout << "max-heap top " << mx.top() << ", min-heap top " << mn.top() << "\n";
}
