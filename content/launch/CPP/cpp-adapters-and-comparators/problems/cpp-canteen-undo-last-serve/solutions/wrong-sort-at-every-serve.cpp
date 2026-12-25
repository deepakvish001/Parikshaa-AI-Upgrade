#include <algorithm>
#include <iostream>
#include <queue>
#include <stack>
#include <vector>
using namespace std;

struct Order {
    int minutes;
    int token;
};

struct After {
    bool operator()(const Order& a, const Order& b) const {
        if (a.minutes != b.minutes) return a.minutes > b.minutes;
        return a.token > b.token;
    }
};

class Counter {
    vector<Order> waiting;
    stack<Order> served;
    int tokens = 0;

public:
    void add(int minutes) { waiting.push_back({minutes, ++tokens}); }
    int serve() {
        if (waiting.empty()) return -1;
        sort(waiting.begin(), waiting.end(), After());
        Order o = waiting.back();
        waiting.pop_back();
        served.push(o);
        return o.token;
    }
    int undo() {
        if (served.empty()) return -1;
        Order o = served.top();
        served.pop();
        waiting.push_back(o);
        return o.token;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    Counter counter;
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            int minutes;
            cin >> minutes;
            counter.add(minutes);
        } else if (kind == 2) {
            cout << counter.serve() << '\n';
        } else {
            cout << counter.undo() << '\n';
        }
    }
    return 0;
}
