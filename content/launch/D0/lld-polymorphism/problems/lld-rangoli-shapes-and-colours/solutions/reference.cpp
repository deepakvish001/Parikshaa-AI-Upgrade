#include <bits/stdc++.h>
using namespace std;

struct Shape {
    virtual ~Shape() = default;
    virtual bool contains(int x, int y) const = 0;
};

class Circle : public Shape {
    int cx, cy, r;

public:
    Circle(int cx, int cy, int r) : cx(cx), cy(cy), r(r) {}
    bool contains(int x, int y) const override {
        int dx = x - cx, dy = y - cy;
        return dx * dx + dy * dy <= r * r;
    }
};

class Rect : public Shape {
    int x1, y1, x2, y2;

public:
    Rect(int x1, int y1, int x2, int y2) : x1(x1), y1(y1), x2(x2), y2(y2) {}
    bool contains(int x, int y) const override { return x1 <= x && x <= x2 && y1 <= y && y <= y2; }
};

class Cut : public Shape {
    shared_ptr<Shape> outer, inner;

public:
    Cut(shared_ptr<Shape> outer, shared_ptr<Shape> inner) : outer(move(outer)), inner(move(inner)) {}
    bool contains(int x, int y) const override { return outer->contains(x, y) && !inner->contains(x, y); }
};

class Rangoli {
    vector<pair<string, shared_ptr<Shape>>> layers;

public:
    void add(string colour, shared_ptr<Shape> shape) { layers.emplace_back(move(colour), move(shape)); }
    string colourAt(int x, int y) const {
        for (size_t i = layers.size(); i-- > 0;)
            if (layers[i].second->contains(x, y)) return layers[i].first;
        return "floor";
    }
    int layersAt(int x, int y) const {
        int n = 0;
        for (const auto& layer : layers) n += layer.second->contains(x, y);
        return n;
    }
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
