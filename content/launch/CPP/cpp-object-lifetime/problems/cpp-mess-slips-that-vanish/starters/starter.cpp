#include <iostream>
#include <string>
using namespace std;

void ring() { cout << "bell\n"; }

// Write the class Slip here.
class Slip {
public:
    Slip(const string& name) {}
    string owner() const { return ""; }
};

void show(const Slip& s) { cout << "read " << s.owner() << '\n'; }

void serve(int kind, const string& name) {
    // TODO: your code here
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
