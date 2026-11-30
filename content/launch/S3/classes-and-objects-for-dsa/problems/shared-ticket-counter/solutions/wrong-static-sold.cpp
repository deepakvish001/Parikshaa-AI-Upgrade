#include <bits/stdc++.h>
using namespace std;

// Bug: sold is static too, so ALL counters share one count. get(i) prints the total of every counter.
class Counter {
public:
    inline static long long sold = 0;
    inline static long long total = 0;
    void inc() {
        sold++;
        total++;
    }
    long long get() const { return sold; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, q;
    cin >> k >> q;
    vector<Counter> counters(k + 1);
    string out;
    while (q--) {
        string op;
        cin >> op;
        if (op == "total") {
            out += to_string(Counter::total) + '\n';
        } else {
            int i;
            cin >> i;
            if (op == "inc") counters[i].inc();
            else out += to_string(counters[i].get()) + '\n';
        }
    }
    cout << out;
    return 0;
}
