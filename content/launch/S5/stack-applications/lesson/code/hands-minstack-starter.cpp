#include <bits/stdc++.h>
using namespace std;

// A stack with push, pop, top and getMin, every operation O(1).
struct MinStack {
    // TODO: store each value together with the minimum of the stack up to it
    // (pairs), or keep a second stack of minimums. Do not scan the stack in getMin.
    vector<long long> st;
    void push(long long x) { st.push_back(x); }
    void pop() { st.pop_back(); }
    long long top() const { return st.back(); }
    long long getMin() const {
        // TODO: return the smallest value in the stack in O(1)
        return st.back();
    }
    bool empty() const { return st.empty(); }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    MinStack s;
    string op;
    string out;
    for (int i = 0; i < q; i++) {
        cin >> op;
        if (op == "push") {
            long long x;
            cin >> x;
            s.push(x);
            continue;
        }
        if (s.empty()) { out += "EMPTY\n"; continue; }  // never call top() on an empty stack
        if (op == "pop") { out += to_string(s.top()) + "\n"; s.pop(); }
        else if (op == "top") out += to_string(s.top()) + "\n";
        else out += to_string(s.getMin()) + "\n";
    }
    cout << out;
}
