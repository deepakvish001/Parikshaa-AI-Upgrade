#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

// Write Shape, Rect, RightTriangle and Group here.
class Shape {
public:
    virtual ~Shape() = default;
    virtual long long area2() const { return 0; }
    virtual int pieces() const { return 0; }
    virtual void widen(long long d) {}
    virtual unique_ptr<Shape> clone() const { return nullptr; }
};
class Rect : public Shape {
public:
    Rect(long long w, long long h) {}
    unique_ptr<Shape> clone() const override { return make_unique<Rect>(*this); }
};
class RightTriangle : public Shape {
public:
    RightTriangle(long long a, long long b) {}
    unique_ptr<Shape> clone() const override { return make_unique<RightTriangle>(*this); }
};
class Group : public Shape {
public:
    void add(const Shape& s) {}
    unique_ptr<Shape> clone() const override { return make_unique<Group>(); }
};

int main() {
    int q;
    cin >> q;
    vector<unique_ptr<Shape>> plans;
    while (q--) {
        string op;
        cin >> op;
        if (op == "rect" || op == "tri") {
            long long x, y;
            cin >> x >> y;
            if (op == "rect")
                plans.push_back(make_unique<Rect>(x, y));
            else
                plans.push_back(make_unique<RightTriangle>(x, y));
        } else if (op == "group") {
            plans.push_back(make_unique<Group>());
        } else {
            int i;
            cin >> i;
            if (op == "copy") {
                auto c = plans[i - 1]->clone();
                plans.push_back(move(c));
            } else if (op == "add") {
                int j;
                cin >> j;
                Group* g = dynamic_cast<Group*>(plans[i - 1].get());
                if (!g) continue;
                if (plans[j - 1]->pieces() == 0)
                    cout << "empty\n";
                else if (g->pieces() + plans[j - 1]->pieces() > 200)
                    cout << "full\n";
                else
                    g->add(*plans[j - 1]);
            } else if (op == "widen") {
                long long d;
                cin >> d;
                plans[i - 1]->widen(d);
            } else {
                cout << plans[i - 1]->area2() << ' ' << plans[i - 1]->pieces() << '\n';
            }
        }
    }
    return 0;
}
