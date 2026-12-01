#include <bits/stdc++.h>
using namespace std;

// A queue on a fixed array of n slots. Keep front (the oldest item) and count.
struct Ring {
    vector<long long> a;
    int n, front = 0, count = 0;
    explicit Ring(int cap) : a(cap), n(cap) {}
    // Return false when the ring is full; otherwise store x at the rear.
    bool push(long long x) {
        if (count == n) return false;
        a[(front + count) % n] = x;
        count++;
        return true;
    }
    // Return false when empty; otherwise put the oldest item in out and remove it.
    bool pop(long long &out) {
        if (count == 0) return false;
        out = a[front];
        front = (front + 1) % n;
        count--;
        return true;
    }
    // Return false when empty; otherwise put the oldest item in out.
    bool peek(long long &out) const {
        if (count == 0) return false;
        out = a[front];
        return true;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    Ring r(n);
    string op;
    long long x;
    for (int i = 0; i < q; i++) {
        cin >> op;
        if (op == "push") {
            cin >> x;
            cout << (r.push(x) ? "OK" : "FULL") << "\n";
        } else if (op == "pop") {
            if (r.pop(x)) cout << x << "\n"; else cout << "EMPTY\n";
        } else if (op == "front") {
            if (r.peek(x)) cout << x << "\n"; else cout << "EMPTY\n";
        } else {
            cout << r.count << "\n";
        }
    }
    return 0;
}
