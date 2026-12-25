#include <iostream>
#include <memory>
using namespace std;

// Write the classes Letter, Registered and Express here.
class Letter {
public:
    Letter(int w) {}
    virtual ~Letter() {}
    virtual int fee() const { return 0; }
};
class Registered : public Letter {
public:
    Registered(int w) : Letter(w) {}
};
class Express : public Registered {
public:
    Express(int w) : Registered(w) {}
};

int main() {
    int q;
    cin >> q;
    while (q--) {
        int type, w;
        cin >> type >> w;
        unique_ptr<Letter> p;
        if (type == 1) p = make_unique<Letter>(w);
        else if (type == 2) p = make_unique<Registered>(w);
        else p = make_unique<Express>(w);
        cout << "pay " << p->fee() << '\n';
    }
}
