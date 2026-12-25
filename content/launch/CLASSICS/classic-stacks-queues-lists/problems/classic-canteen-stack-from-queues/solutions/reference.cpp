#include <bits/stdc++.h>
using namespace std;

// The only tool you may use.
struct MessQueue {
    deque<int> items;
    void push(int x) { items.push_back(x); }
    int pop() { int x = items.front(); items.pop_front(); return x; }
    int front() const { return items.front(); }
    int size() const { return (int)items.size(); }
};

struct MyStack {
    MessQueue q;
    void push(int x) {
        q.push(x);  // viz: push
        for (int k = q.size() - 1; k > 0; k--)
            q.push(q.pop());  // viz: turn
    }
    int pop() {
        if (q.size() == 0) return -1;
        return q.pop();  // viz: pop
    }
    int top() {
        return q.size() ? q.front() : -1;
    }
    bool empty() {
        return q.size() == 0;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int count;
    cin >> count;
    MyStack stack;
    while (count--) {
        string word;
        cin >> word;
        if (word == "push") {
            int x;
            cin >> x;
            stack.push(x);
        } else if (word == "pop") {
            cout << stack.pop() << '\n';
        } else if (word == "top") {
            cout << stack.top() << '\n';
        } else {
            cout << (stack.empty() ? "yes" : "no") << '\n';
        }
    }
    return 0;
}
