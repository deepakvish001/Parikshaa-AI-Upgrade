#include <bits/stdc++.h>
using namespace std;

// A queue made of two stacks. New items go on "in". Old items leave from "out".
// Only when "out" is empty do we move everything from "in" to "out".
// The move reverses the order, so the oldest item ends up on top of "out".
struct TwoStackQueue {
    vector<int> in, out;        // a vector used as a stack: push_back, back, pop_back
    long long moves = 0;        // how many items were moved from in to out, in total
    int lastMove = 0;           // how many the last front()/pop() call moved
    void push(int x) { in.push_back(x); }
    bool empty() const { return in.empty() && out.empty(); }
    void refill() {
        lastMove = 0;
        if (!out.empty()) return;               // never move while out still has items
        while (!in.empty()) {
            out.push_back(in.back());
            in.pop_back();
            moves++; lastMove++;
        }
    }
    int front() { refill(); return out.back(); } // call only when not empty
    int pop() { int x = front(); out.pop_back(); return x; }
};

int main() {
    TwoStackQueue q;
    for (int x : {1, 2, 3}) q.push(x);
    cout << "push 1 2 3\n";
    int x = q.pop();
    cout << "pop -> " << x << " (moved " << q.lastMove << ")\n";
    q.push(4); q.push(5);
    cout << "push 4 5\n";
    for (int k = 0; k < 4; k++) {
        x = q.pop();
        cout << "pop -> " << x << " (moved " << q.lastMove << ")\n";
    }

    // 200000 random operations, checked against std::queue.
    TwoStackQueue t;
    queue<int> ref;
    unsigned long long seed = 12345;
    auto rnd = [&]() { seed = (seed * 1103515245ULL + 12345ULL) % 2147483648ULL; return (int)(seed >> 8); };
    int ops = 200000, maxOneCall = 0, pushes = 0;
    bool same = true;
    for (int i = 0; i < ops; i++) {
        if (ref.empty() || rnd() % 3 != 0) {      // about two pushes for each pop
            int v = rnd() % 1000;
            t.push(v); ref.push(v); pushes++;
        } else {
            int a = t.pop(), b = ref.front(); ref.pop();
            if (a != b) same = false;
            maxOneCall = max(maxOneCall, t.lastMove);
        }
    }
    cout << "operations: " << ops << ", same as a plain queue: " << (same ? "yes" : "no") << "\n";
    cout << "pushes: " << pushes << ", total moves: " << t.moves << "\n";
    cout << "most moves in one pop: " << maxOneCall << "\n";
    return 0;
}
