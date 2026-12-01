#include <bits/stdc++.h>
using namespace std;

int main() {
    // std::stack: push, top, pop, empty, size. pop() returns nothing: read top() first.
    stack<int> st;
    for (int x : {10, 20, 30}) st.push(x);
    cout << "stack: top " << st.top() << ", size " << st.size() << "\n";
    cout << "stack pops:";
    while (!st.empty()) {      // check empty() BEFORE top(): top() on an empty stack is UB
        cout << " " << st.top();
        st.pop();
    }
    cout << "\n";
    // Safe top: decide what "no top" means yourself.
    cout << "top of empty stack: " << (st.empty() ? string("none") : to_string(st.top())) << "\n";

    // A vector used as a stack: push_back, back, pop_back. You can also look inside.
    vector<int> v;
    for (int x : {1, 2, 3}) v.push_back(x);
    cout << "vector bottom to top:";
    for (int x : v) cout << " " << x;
    cout << "\n";
    int t = v.back();
    v.pop_back();
    cout << "vector popped " << t << ", now size " << v.size() << "\n";

    // A stack of pairs, as used by the min-stack.
    stack<pair<int, int>> ps;
    ps.push({7, 7});
    ps.push({4, min(4, ps.top().second)});
    ps.push({9, min(9, ps.top().second)});
    cout << "pair stack: top value " << ps.top().first << ", min " << ps.top().second << "\n";
}
