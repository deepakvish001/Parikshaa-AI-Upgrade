#include <bits/stdc++.h>
using namespace std;

// Way 1: every entry stores its value and the minimum of the stack up to it.
struct PairMinStack {
    vector<pair<int, int>> st;  // (value, min so far)
    void push(int x) { st.push_back({x, st.empty() ? x : min(x, st.back().second)}); }
    void pop() { st.pop_back(); }
    int top() const { return st.back().first; }
    int getMin() const { return st.back().second; }
    bool empty() const { return st.empty(); }
};

// Way 2: a main stack and a second stack that holds only the minimums.
struct TwoStackMin {
    vector<int> st, mins;
    void push(int x) {
        st.push_back(x);
        if (mins.empty() || x <= mins.back()) mins.push_back(x);  // <=, not <: keep duplicates
    }
    void pop() {
        if (st.back() == mins.back()) mins.pop_back();
        st.pop_back();
    }
    int top() const { return st.back(); }
    int getMin() const { return mins.back(); }
    bool empty() const { return st.empty(); }
};

int main() {
    PairMinStack a;
    TwoStackMin b;
    for (int x : {5, 3, 7, 3}) {
        a.push(x); b.push(x);
        cout << "push " << x << ": min " << a.getMin() << " / " << b.getMin() << "\n";
    }
    while (!a.empty()) {
        int t = a.top();
        a.pop(); b.pop();
        if (a.empty()) cout << "pop " << t << ": stack empty\n";
        else cout << "pop " << t << ": min " << a.getMin() << " / " << b.getMin() << "\n";
    }

    // Random check against a slow minimum (a full scan), with our own generator so C++ and Java agree.
    unsigned long long seed = 12345;
    vector<int> slow;
    int bad = 0, maxSize = 0;
    for (int op = 0; op < 200000; op++) {
        seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
        int r = (int)(seed >> 33);
        if (slow.empty() || r % 2 == 0) {
            int x = r % 1000;
            a.push(x); b.push(x); slow.push_back(x);
        } else {
            a.pop(); b.pop(); slow.pop_back();
        }
        maxSize = max(maxSize, (int)slow.size());
        if (!slow.empty()) {
            int m = *min_element(slow.begin(), slow.end());
            if (a.getMin() != m || b.getMin() != m || a.top() != slow.back()) bad++;
        }
    }
    cout << "random check: 200000 ops, largest size " << maxSize << ", " << bad << " wrong\n";
}
