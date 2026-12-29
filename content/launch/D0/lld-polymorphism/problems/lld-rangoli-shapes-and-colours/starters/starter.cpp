#include <bits/stdc++.h>
using namespace std;

struct Shape {
    virtual ~Shape() = default;
    virtual bool contains(int x, int y) const = 0;
};

class Circle : public Shape {
public:
    Circle(int cx, int cy, int r) {} // TODO
    bool contains(int x, int y) const override { return false; }
};

class Rect : public Shape {
public:
    Rect(int x1, int y1, int x2, int y2) {}
    bool contains(int x, int y) const override { return false; }
};

class Cut : public Shape {
public:
    Cut(shared_ptr<Shape> outer, shared_ptr<Shape> inner) {}
    bool contains(int x, int y) const override { return false; }
};

class Rangoli {
public:
    void add(string colour, shared_ptr<Shape> shape) {}
    string colourAt(int x, int y) const { return ""; }
    int layersAt(int x, int y) const { return 0; }
};

// ---- The program around your classes. ----
class Diamond : public Shape {
    int cx, cy, r;

public:
    Diamond(int cx, int cy, int r) : cx(cx), cy(cy), r(r) {}
    bool contains(int x, int y) const override { return abs(x - cx) + abs(y - cy) <= r; }
};

int main() {
    int q;
    cin >> q;
    Rangoli rangoli;
    vector<shared_ptr<Shape>> shapes;
    while (q--) {
        string name, colour;
        int a, b, c, d;
        cin >> name;
        if (name == "colour") { cin >> a >> b; cout << rangoli.colourAt(a, b) << "\n"; continue; }
        if (name == "layers") { cin >> a >> b; cout << rangoli.layersAt(a, b) << "\n"; continue; }
        cin >> colour >> a >> b;
        shared_ptr<Shape> shape;
        if (name == "circle") { cin >> c; shape = make_shared<Circle>(a, b, c); }
        else if (name == "diamond") { cin >> c; shape = make_shared<Diamond>(a, b, c); }
        else if (name == "rect") { cin >> c >> d; shape = make_shared<Rect>(a, b, c, d); }
        else shape = make_shared<Cut>(shapes[a - 1], shapes[b - 1]);
        shapes.push_back(shape);
        rangoli.add(colour, shape);
    }
}
