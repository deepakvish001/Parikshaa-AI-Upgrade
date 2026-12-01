#include <bits/stdc++.h>
using namespace std;

// Worked example 3: the median after every new value, with two heaps.
// low  = max-heap with the smaller half; it may hold 1 more than high.
// high = min-heap with the bigger half.
struct Median {
    priority_queue<int> low;
    priority_queue<int, vector<int>, greater<int>> high;
    void add(int x) {
        if (low.empty() || x <= low.top()) low.push(x); else high.push(x);
        if (low.size() > high.size() + 1) { high.push(low.top()); low.pop(); }
        else if (high.size() > low.size()) { low.push(high.top()); high.pop(); }
    }
    string get() const {  // values are >= 0 here
        if (low.size() > high.size()) return to_string(low.top());
        long long s = (long long)low.top() + high.top();  // long long: the sum can pass 2^31 - 1
        return to_string(s / 2) + (s % 2 ? ".5" : "");
    }
};

int main() {
    vector<int> stream = {12, 4, 30, 8, 8, 25, 3, 17, 21};
    Median m;
    for (int x : stream) {
        m.add(x);
        cout << "add " << x << ": sizes " << m.low.size() << "+" << m.high.size()
             << ", median " << m.get() << "\n";
    }
    // Check against a sorted list on 2000 values, some of them close to 10^9.
    Median big;
    vector<long long> sorted;
    long long x = 99;
    int bad = 0;
    for (int i = 0; i < 2000; i++) {
        x = (x * 1103515245 + 12345) % 2147483648LL;
        int v = (i % 2 ? 1000000000 - (int)(x % 1000) : (int)(x % 1000000000));
        big.add(v);
        sorted.insert(upper_bound(sorted.begin(), sorted.end(), (long long)v), v);
        size_t n = sorted.size();
        long long s = (n % 2) ? 2 * sorted[n / 2] : sorted[n / 2 - 1] + sorted[n / 2];
        string want = to_string(s / 2) + (s % 2 ? ".5" : "");
        if (big.get() != want) bad++;
    }
    cout << "2000 medians checked against a sorted list, wrong: " << bad << "\n";
    cout << "last median: " << big.get() << "\n";
}
