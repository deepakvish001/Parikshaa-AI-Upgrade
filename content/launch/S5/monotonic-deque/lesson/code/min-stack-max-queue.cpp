#include <bits/stdc++.h>
using namespace std;

// Worked example 2. Two small designs, every operation O(1) or amortized O(1).

// A price board with undo. Each entry also stores the smallest price at or below it.
struct MinStack {
    vector<pair<int, int>> st;  // (price, smallest price from the bottom up to here)
    void push(int x) { st.push_back({x, st.empty() ? x : min(x, st.back().second)}); }
    int pop() { int x = st.back().first; st.pop_back(); return x; }
    int getMin() const { return st.back().second; }
    bool empty() const { return st.empty(); }
};

// Parcels on a belt: join at the back, leave at the front, ask for the heaviest.
// Every parcel gets an id 0, 1, 2, ... in the order it joins. The deque keeps ids.
struct MaxQueue {
    vector<int> weight;  // weight[id]
    int head = 0;        // id of the parcel at the front
    deque<int> dq;       // ids; weights fall from front to back
    void push(int w) {
        int id = weight.size();
        weight.push_back(w);
        while (!dq.empty() && weight[dq.back()] <= w) dq.pop_back();
        dq.push_back(id);
    }
    int pop() {
        if (dq.front() == head) dq.pop_front();  // the heaviest is leaving
        return weight[head++];
    }
    int getMax() const { return weight[dq.front()]; }
    bool empty() const { return head == (int)weight.size(); }
};

int main() {
    MinStack board;
    vector<string> ops1 = {"push 30", "push 25", "push 40", "min", "push 25", "pop", "min", "pop", "pop", "min"};
    cout << "price board (min-stack):";
    for (const string& op : ops1) {
        if (op == "pop") cout << " pop=" << board.pop();
        else if (op == "min") cout << " min=" << board.getMin();
        else board.push(stoi(op.substr(5)));
    }
    cout << "\n";

    MaxQueue belt;
    vector<string> ops2 = {"push 4", "push 9", "push 2", "max", "push 9", "pop", "pop", "max",
                           "push 3", "pop", "max", "pop", "max", "pop", "max"};
    cout << "parcel belt (max-queue):";
    for (const string& op : ops2) {
        if (op == "pop") cout << " pop=" << belt.pop();
        else if (op == "max") {
            if (belt.empty()) cout << " max=EMPTY";
            else cout << " max=" << belt.getMax();
        } else belt.push(stoi(op.substr(5)));
    }
    cout << "\n";

    // 1000000 parcels: push all, then pop all, asking for the maximum each time.
    MaxQueue big;
    long long sum = 0;
    for (int i = 0; i < 1000000; i++) big.push((int)(1LL * i * 7919 % 1000003));
    while (!big.empty()) {
        sum += big.getMax();
        big.pop();
    }
    cout << "1000000 parcels: sum of the maximum before each pop = " << sum << "\n";
}
