#include <iostream>
#include <map>
#include <string>
#include <vector>
using namespace std;

class FineRegister {
    map<string, int> fines;

public:
    int& operator[](const string& name) {
        return fines[name];
    }
    int operator[](const string& name) const {
        auto it = fines.lower_bound(name);
        return it == fines.end() ? 0 : it->second;
    }
    int size() const {
        return static_cast<int>(fines.size());
    }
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
