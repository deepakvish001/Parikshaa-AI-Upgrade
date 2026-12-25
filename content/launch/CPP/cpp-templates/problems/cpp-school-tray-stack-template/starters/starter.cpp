#include <iostream>
#include <string>
#include <vector>
using namespace std;

// Write the class template Tray here.
template <class T>
class Tray {
public:
    void push(const T& x) {}
    void pop() {}
    const T& top() const { static T* none = nullptr; return *none; }
    bool isEmpty() const { return true; }
    int howMany() const { return 0; }
};

struct Roll {
    int number;
    explicit Roll(int number) : number(number) {}
};

ostream& operator<<(ostream& os, const Roll& r) {
    return os << r.number;
}

template <class T>
void act(Tray<T>& tray, const string& op) {
    if (op == "count") {
        cout << tray.howMany() << '\n';
    } else if (tray.isEmpty()) {
        cout << "empty\n";
    } else if (op == "take") {
        cout << tray.top() << '\n';
        tray.pop();
    } else if (op == "look") {
        cout << tray.top() << '\n';
    } else {
        Tray<T> copy = tray;
        while (!copy.isEmpty()) {
            cout << copy.top();
            copy.pop();
            cout << (copy.isEmpty() ? '\n' : ' ');
        }
    }
}

int main() {
    Tray<string> names;
    Tray<int> maths, science;
    Tray<Roll> rolls;
    int q;
    cin >> q;
    while (q--) {
        int t;
        string op;
        cin >> t >> op;
        if (op == "push") {
            if (t == 1) {
                string s;
                cin >> s;
                names.push(s);
            } else {
                int v;
                cin >> v;
                if (t == 2) maths.push(v);
                else if (t == 3) science.push(v);
                else rolls.push(Roll(v));
            }
        } else if (t == 1) {
            act(names, op);
        } else if (t == 2) {
            act(maths, op);
        } else if (t == 3) {
            act(science, op);
        } else {
            act(rolls, op);
        }
    }
    return 0;
}
