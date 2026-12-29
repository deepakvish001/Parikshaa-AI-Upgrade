#include <bits/stdc++.h>
using namespace std;

struct Shape {
    virtual ~Shape() = default;
    virtual string label() const = 0;
    virtual long long area() const = 0;
};

class Rectangle : public Shape {
    int width, height;

public:
    Rectangle(int width, int height) : width(width), height(height) {}
    string label() const override { return "rectangle"; }
    long long area() const override { return 1LL * width * height; }
};

class Square : public Shape {
    int side;

public:
    explicit Square(int side) : side(side) {}
    string label() const override { return "square"; }
    long long area() const override { return 1LL * side * side; }
};

class Tool {
public:
    virtual ~Tool() = default;
    virtual unique_ptr<Shape> makeShape(int left, int top, int width, int height) const = 0;
    unique_ptr<Shape> drag(int x1, int y1, int x2, int y2) const { return nullptr; } // TODO
};

class RectangleTool : public Tool {
public:
    unique_ptr<Shape> makeShape(int left, int top, int width, int height) const override { return nullptr; }
};

class SquareTool : public Tool {
public:
    unique_ptr<Shape> makeShape(int left, int top, int width, int height) const override { return nullptr; }
};

class Canvas {
public:
    void use(shared_ptr<Tool> tool) {}
    bool drag(int x1, int y1, int x2, int y2) { return false; }
    vector<string> labels() const { return {}; }
    long long totalArea() const { return 0; }
};

// ---- The program around your classes. ----
class Stamp : public Shape {
    string text;

public:
    explicit Stamp(string text) : text(move(text)) {}
    string label() const override { return text; }
    long long area() const override { return 1; }
};

class StampTool : public Tool {
public:
    unique_ptr<Shape> makeShape(int left, int top, int width, int height) const override {
        return make_unique<Stamp>("stamp-" + to_string(left) + "-" + to_string(top) + "-" + to_string(width) + "x" + to_string(height));
    }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Tool>> tools;
    tools["rectangle"] = make_shared<RectangleTool>();
    tools["square"] = make_shared<SquareTool>();
    tools["stamp"] = make_shared<StampTool>();
    map<string, Canvas> canvases;
    Canvas* canvas = &canvases["main"];
    while (q--) {
        string name, word;
        cin >> name;
        if (name == "open") { cin >> word; canvas = &canvases[word]; }
        else if (name == "use") { cin >> word; canvas->use(tools[word]); }
        else if (name == "drag") {
            int a, b, c, d;
            cin >> a >> b >> c >> d;
            cout << (canvas->drag(a, b, c, d) ? "yes\n" : "no\n");
        } else if (name == "labels") {
            string all;
            for (const string& s : canvas->labels()) all += (all.empty() ? "" : " ") + s;
            cout << (all.empty() ? "-" : all) << "\n";
        } else cout << canvas->totalArea() << "\n";
    }
}
