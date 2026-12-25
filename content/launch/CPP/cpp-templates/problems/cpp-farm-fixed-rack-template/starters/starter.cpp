#include <iostream>
#include <string>
using namespace std;

// Write the class template Rack here.
template <class T, int N>
class Rack {
public:
    bool put(int i, const T& x) { return false; }
    bool get(int i, T& out) const { return false; }
    int slots() const { return 0; }
    T sum() const { return T(); }
    int best() const { return 0; }
};

template <class T>
void show(const T& v) {
    cout << v;
}

void show(const string& v) {
    cout << (v.empty() ? "-" : v);
}

template <class T, int N>
void act(Rack<T, N>& rack, const string& op) {
    if (op == "sum") {
        show(rack.sum());
    } else if (op == "best") {
        cout << rack.best() << ' ' << rack.slots();
    } else {
        int i;
        cin >> i;
        if (op == "get") {
            T out = T();
            if (rack.get(i, out)) show(out);
            else cout << "no";
        } else {
            T x;
            cin >> x;
            if (op == "put") {
                cout << (rack.put(i, x) ? "ok" : "no");
            } else {
                Rack<T, N> copy = rack;
                copy.put(i, x);
                show(copy.sum());
                cout << ' ';
                show(rack.sum());
            }
        }
    }
    cout << '\n';
}

int main() {
    Rack<int, 7> eggs;
    Rack<long long, 100> grain;
    Rack<string, 4> cows;
    int q;
    cin >> q;
    while (q--) {
        int r;
        string op;
        cin >> r >> op;
        if (r == 1) act(eggs, op);
        else if (r == 2) act(grain, op);
        else act(cows, op);
    }
    return 0;
}
