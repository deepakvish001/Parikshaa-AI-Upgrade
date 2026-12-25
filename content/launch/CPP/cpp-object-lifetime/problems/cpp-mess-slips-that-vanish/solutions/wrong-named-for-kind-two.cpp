#include <iostream>
#include <string>
using namespace std;

void ring() { cout << "bell\n"; }

class Slip {
    string name;

public:
    Slip(const string& name) : name(name) { cout << "write " << name << '\n'; }
    ~Slip() { cout << "tear " << name << '\n'; }
    string owner() const { return name; }
};

void show(const Slip& s) { cout << "read " << s.owner() << '\n'; }

void serve(int kind, const string& name) {
    if (kind == 1) {
        Slip{name};
        ring();
    } else if (kind == 2) {
        Slip s(name);
        show(s);
        ring();
    } else if (kind == 3) {
        Slip s(name);
        show(s);
        ring();
    } else {
        ring();
        show(Slip(name));
    }
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        int kind;
        string name;
        cin >> kind >> name;
        serve(kind, name);
    }
    return 0;
}
