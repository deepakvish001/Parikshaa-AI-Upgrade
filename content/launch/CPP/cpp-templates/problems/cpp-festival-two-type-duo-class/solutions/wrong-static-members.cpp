#include <iostream>
#include <string>
using namespace std;

template <class A, class B>
class Duo {
    static inline A a{};
    static inline B b{};

public:
    Duo(A first, B second) {
        a = first;
        b = second;
    }
    A first() const { return a; }
    B second() const { return b; }
    void setFirst(A x) { a = x; }
    void setSecond(B x) { b = x; }
    Duo<B, A> flipped() const { return Duo<B, A>(b, a); }
};

template <class A, class B>
void show(const Duo<A, B>& d) {
    cout << d.first() << ' ' << d.second();
}

template <class A, class B>
void act(Duo<A, B>& card, int op) {
    if (op == 2) {
        B y;
        cin >> y;
        card.setSecond(y);
    } else {
        A x;
        cin >> x;
        if (op == 1) {
            card.setFirst(x);
        } else if (op == 3) {
            Duo<B, A> f = card.flipped();
            f.setSecond(x);
            show(f);
            cout << ' ';
        } else {
            Duo<A, B> copy = card;
            copy.setFirst(x);
            show(copy);
            cout << ' ';
        }
    }
    show(card);
    cout << '\n';
}

int main() {
    string name, w1, w2;
    int lamps, p, r;
    cin >> name >> lamps >> p >> r >> w1 >> w2;
    Duo<string, int> one(name, lamps);
    Duo<int, int> two(p, r);
    Duo<string, string> three(w1, w2);
    int q;
    cin >> q;
    while (q--) {
        int c, op;
        cin >> c >> op;
        if (c == 1) act(one, op);
        else if (c == 2) act(two, op);
        else act(three, op);
    }
    return 0;
}
