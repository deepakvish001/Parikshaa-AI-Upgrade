#include <bits/stdc++.h>
using namespace std;

// Each Counter owns its own count (instance field). The total belongs to the class (static field):
// one value shared by all counters, updated inside inc(), so total() is O(1).
class Counter {
    long long sold = 0;                       // private: only inc() changes it

public:
    inline static long long total = 0;        // C++17: one copy for the whole class

    void inc() {
        sold++;
        total++;
    }
    long long get() const { return sold; }
    static long long getTotal() { return total; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, q;
    cin >> k >> q;
    vector<Counter> counters(k + 1);          // k + 1 separate objects; index 0 is unused
    string out;
    for (int j = 0; j < q; j++) {
        string op;
        cin >> op;
        if (op == "inc") {
            int i;
            cin >> i;
            Counter& c = counters[i];         // a reference: c.inc() changes the object inside the vector
            c.inc();
            long long mine = c.get(), total = Counter::getTotal();   // viz: inc
            (void)mine; (void)total;
        } else if (op == "get") {
            int i;
            cin >> i;
            out += to_string(counters[i].get()) + '\n';             // viz: get
        } else {
            out += to_string(Counter::getTotal()) + '\n';           // viz: total
        }
    }
    cout << out;
    return 0;
}
