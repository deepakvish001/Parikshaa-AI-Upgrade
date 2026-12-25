#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

class Shape {
public:
    virtual ~Shape() = default;
    virtual long long area2() const = 0;
    virtual int pieces() const = 0;
    virtual void widen(long long d) = 0;
    virtual unique_ptr<Shape> clone() const = 0;
};

class Rect : public Shape {
    long long w, h;

public:
    Rect(long long w, long long h) : w(w), h(h) {}
    long long area2() const override { return 2 * w * h; }
    int pieces() const override { return 1; }
    void widen(long long d) override {
        w += d;
        h += d;
    }
    unique_ptr<Shape> clone() const override { return make_unique<Rect>(*this); }
};

class RightTriangle : public Shape {
    long long a, b;

public:
    RightTriangle(long long a, long long b) : a(a), b(b) {}
    long long area2() const override { return a * b; }
    int pieces() const override { return 1; }
    void widen(long long d) override {
        a += d;
        b += d;
    }
    unique_ptr<Shape> clone() const override { return make_unique<RightTriangle>(*this); }
};

class Group : public Shape {
    vector<unique_ptr<Shape>> parts;
    long long saved = 0;

public:
    void add(const Shape& s) {
        unique_ptr<Shape> copy = s.clone();
        saved += copy->area2();
        parts.push_back(move(copy));
    }
    long long area2() const override {
        return saved;
    }
    int pieces() const override {
        int sum = 0;
        for (const auto& p : parts) sum += p->pieces();
        return sum;
    }
    void widen(long long d) override {
        for (auto& p : parts) p->widen(d);
    }
    unique_ptr<Shape> clone() const override {
        auto g = make_unique<Group>();
        for (const auto& p : parts) g->parts.push_back(p->clone());
        g->saved = saved;
        return g;
    }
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
