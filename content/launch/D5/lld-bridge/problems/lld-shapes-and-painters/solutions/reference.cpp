#include <bits/stdc++.h>
using namespace std;

struct Painter {
    virtual ~Painter() = default;
    virtual string row(int gap, int length) = 0;
};

struct Shape {
    virtual ~Shape() = default;
    virtual vector<string> draw() = 0;
    virtual bool grow(int factor) = 0;
    virtual int cells() const = 0;
};

const int LIMIT = 20;

class TextPainter : public Painter {
    char mark;

public:
    explicit TextPainter(char mark) : mark(mark) {}
    string row(int gap, int length) override { return string(gap, '.') + string(length, mark); }
};

class CodePainter : public Painter {
public:
    string row(int gap, int length) override {
        return (gap > 0 ? to_string(gap) + "." : "") + to_string(length) + "x";
    }
};

class Box : public Shape {
    shared_ptr<Painter> painter;
    int width, height;

public:
    Box(shared_ptr<Painter> painter, int width, int height)
        : painter(move(painter)), width(width), height(height) {}
    vector<string> draw() override {
        vector<string> rows;
        for (int i = 0; i < height; i++) rows.push_back(painter->row(0, width));
        return rows;
    }
    bool grow(int factor) override {
        if (max(width, height) * factor > LIMIT) return false;
        width *= factor;
        height *= factor;
        return true;
    }
    int cells() const override { return width * height; }
};

class Stairs : public Shape {
    shared_ptr<Painter> painter;
    int steps;

public:
    Stairs(shared_ptr<Painter> painter, int steps) : painter(move(painter)), steps(steps) {}
    vector<string> draw() override {
        vector<string> rows;
        for (int i = 1; i <= steps; i++) rows.push_back(painter->row(steps - i, i));
        return rows;
    }
    bool grow(int factor) override {
        if (steps * factor > LIMIT) return false;
        steps *= factor;
        return true;
    }
    int cells() const override { return steps * (steps + 1) / 2; }
};

// ---- The program around your classes. ----
class StitchPainter : public Painter {
    int made = 0;

public:
    string row(int gap, int length) override {
        return to_string(++made) + ":" + to_string(gap) + "+" + to_string(length);
    }
};

class Comb : public Shape {
    shared_ptr<Painter> painter;
    int teeth;

public:
    Comb(shared_ptr<Painter> painter, int teeth) : painter(move(painter)), teeth(teeth) {}
    vector<string> draw() override {
        vector<string> rows;
        for (int i = 0; i < teeth; i++) rows.push_back(painter->row(0, i % 2 ? 1 : teeth));
        return rows;
    }
    bool grow(int) override { return false; }
    int cells() const override { return (teeth + 1) / 2 * teeth + teeth / 2; }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Painter>> painters;
    map<string, shared_ptr<Shape>> shapes;
    while (q--) {
        string name, key, p;
        int a, b;
        cin >> name >> key;
        if (name == "text") { cin >> p; painters[key] = make_shared<TextPainter>(p[0]); }
        else if (name == "code") painters[key] = make_shared<CodePainter>();
        else if (name == "stitch") painters[key] = make_shared<StitchPainter>();
        else if (name == "box") { cin >> p >> a >> b; shapes[key] = make_shared<Box>(painters[p], a, b); }
        else if (name == "stairs") { cin >> p >> a; shapes[key] = make_shared<Stairs>(painters[p], a); }
        else if (name == "comb") { cin >> p >> a; shapes[key] = make_shared<Comb>(painters[p], a); }
        else if (name == "draw") { for (const auto& row : shapes[key]->draw()) cout << row << "\n"; }
        else if (name == "grow") { cin >> a; cout << (shapes[key]->grow(a) ? "yes" : "no") << "\n"; }
        else cout << shapes[key]->cells() << "\n";
    }
}
