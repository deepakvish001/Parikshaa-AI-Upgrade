#include <bits/stdc++.h>
using namespace std;

// A stack with push, pop, top and getMin, every operation O(1).
// Each entry keeps its value and the minimum of the stack up to and including it.
struct MinStack {
    vector<pair<long long, long long>> st;  // (value, min so far)
    void push(long long x) { st.push_back({x, st.empty() ? x : min(x, st.back().second)}); }
    void pop() { st.pop_back(); }
    long long top() const { return st.back().first; }
    long long getMin() const { return st.back().second; }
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
