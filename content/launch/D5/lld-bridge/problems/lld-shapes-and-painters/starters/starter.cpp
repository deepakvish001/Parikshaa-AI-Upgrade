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

class TextPainter : public Painter {
public:
    explicit TextPainter(char mark) {} // TODO
    string row(int gap, int length) override { return ""; }
};

class CodePainter : public Painter {
public:
    string row(int gap, int length) override { return ""; }
};

class Box : public Shape {
public:
    Box(shared_ptr<Painter> painter, int width, int height) {}
    vector<string> draw() override { return {}; }
    bool grow(int factor) override { return false; }
    int cells() const override { return 0; }
};

class Stairs : public Shape {
public:
    Stairs(shared_ptr<Painter> painter, int steps) {}
    vector<string> draw() override { return {}; }
    bool grow(int factor) override { return false; }
    int cells() const override { return 0; }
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
