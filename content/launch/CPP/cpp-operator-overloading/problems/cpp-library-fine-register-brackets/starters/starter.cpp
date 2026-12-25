#include <iostream>
#include <map>
#include <string>
#include <vector>
using namespace std;

// Write the class FineRegister here: two operator[] (one const) and size().
class FineRegister {
public:
    int& operator[](const string& name) { static int none = 0; return none; }
    int operator[](const string& name) const { return 0; }
    int size() const { return 0; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    FineRegister reg;
    const FineRegister& view = reg;
    while (q--) {
        string cmd, name, other;
        int x;
        cin >> cmd;
        if (cmd == "add") {
            cin >> name >> x;
            reg[name] += x;
        } else if (cmd == "set") {
            cin >> name >> x;
            reg[name] = x;
        } else if (cmd == "copy") {
            cin >> name >> other;
            int value = view[other];
            reg[name] = value;
        } else if (cmd == "look") {
            cin >> name;
            cout << view[name] << '\n';
        } else {
            cout << view.size() << '\n';
        }
    }
    cout << view.size() << '\n';
    return 0;
}
