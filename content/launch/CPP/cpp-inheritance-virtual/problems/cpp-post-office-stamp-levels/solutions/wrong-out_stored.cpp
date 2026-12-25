#include <iostream>
#include <memory>
using namespace std;

class Letter {
protected:
    int weight;

public:
    Letter(int w) : weight(w) { cout << "Letter in " << fee() << '\n'; }
    virtual ~Letter() { cout << "Letter out " << fee() << '\n'; }
    virtual int fee() const { return weight; }
};

class Registered : public Letter {
public:
    Registered(int w) : Letter(w) { cout << "Registered in " << fee() << '\n'; }
    ~Registered() override { cout << "Registered out " << fee() << '\n'; }
    int fee() const override { return Letter::fee() + 20; }
};

class Express : public Registered {
public:
    Express(int w) : Registered(w) { cout << "Express in " << fee() << '\n'; }
    ~Express() override { cout << "Express out " << Letter::fee() << '\n'; }
    int fee() const override { return Registered::fee() * 3; }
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
