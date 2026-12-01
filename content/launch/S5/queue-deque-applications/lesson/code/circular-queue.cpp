#include <bits/stdc++.h>
using namespace std;

// A queue on a fixed array of n slots. front = index of the oldest item.
// count = how many items are stored. The next free slot is (front + count) % n.
struct RingQueue {
    vector<int> a;
    int n, front = 0, count = 0;
    explicit RingQueue(int cap) : a(cap, 0), n(cap) {}
    bool empty() const { return count == 0; }
    bool full() const { return count == n; }
    bool push(int x) {
        if (full()) return false;          // refuse: no free slot
        a[(front + count) % n] = x;        // rear wraps round to slot 0
        count++;
        return true;
    }
    bool pop(int &out) {
        if (empty()) return false;         // refuse: nothing to take
        out = a[front];
        front = (front + 1) % n;           // front wraps too
        count--;
        return true;
    }
    string show() const {                  // items from oldest to newest
        string s = "[";
        for (int i = 0; i < count; i++) {
            if (i) s += " ";
            s += to_string(a[(front + i) % n]);
        }
        return s + "]";
    }
};

int main() {
    RingQueue q(4);
    for (int x : {10, 20, 30, 40, 50})
        cout << "push " << x << (q.push(x) ? " ok   " : " FULL ") << q.show() << "\n";
    int v = 0;
    for (int k = 0; k < 2; k++) {
        q.pop(v);
        cout << "pop -> " << v << "    " << q.show() << "  front=" << q.front << "\n";
    }
    for (int x : {50, 60})
        cout << "push " << x << (q.push(x) ? " ok   " : " FULL ") << q.show()
             << "  stored in slot " << (q.front + q.count - 1) % q.n << "\n";
    cout << "raw slots:";
    for (int x : q.a) cout << " " << x;
    cout << "\n";
    while (q.pop(v)) cout << "pop -> " << v << "\n";
    cout << "pop on empty: " << (q.pop(v) ? "got a value" : "EMPTY") << "\n";

    // 1000000 pushes and pops through only 4 slots: the indices keep wrapping.
    RingQueue r(4);
    long long sum = 0;
    for (int i = 1; i <= 1000000; i++) {
        if (r.full()) { r.pop(v); sum += v; }
        r.push(i);
    }
    while (r.pop(v)) sum += v;
    cout << "sum of 1..1000000 through 4 slots = " << sum << "\n";
    return 0;
}
