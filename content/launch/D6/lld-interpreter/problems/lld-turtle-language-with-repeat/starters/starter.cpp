#include <bits/stdc++.h>
using namespace std;

struct Turtle {
    virtual ~Turtle() = default;
    virtual void forward(int n) = 0;
    virtual void left() = 0;
    virtual void right() = 0;
};

struct Step {
    virtual ~Step() = default;
    virtual void run(Turtle& turtle) const = 0;
};

class Repeat : public Step {
public:
    Repeat(int times, shared_ptr<Step> body) {} // TODO
    void run(Turtle& turtle) const override {}
};

class TurtleReader {
public:
    shared_ptr<Step> read(const string& text) { return make_shared<Repeat>(0, nullptr); }
};

// ---- The program around your classes. ----
struct Walker : Turtle {
    int x = 0, y = 0, way = 0;
    void forward(int n) override {
        x += (way == 1 ? n : way == 3 ? -n : 0);
        y += (way == 0 ? n : way == 2 ? -n : 0);
    }

    void left() override { way = (way + 3) % 4; }
    void right() override { way = (way + 1) % 4; }
};

struct Scribe : Turtle {
    string calls;
    void add(const string& call) { calls += (calls.empty() ? "" : " ") + call; }
    void forward(int n) override { add("f" + to_string(n)); }
    void left() override { add("l"); }
    void right() override { add("r"); }
};

class Hop : public Step {
    int n;

public:
    explicit Hop(int n) : n(n) {}
    void run(Turtle& turtle) const override {
        turtle.forward(n);
        turtle.right();
        turtle.forward(n);
        turtle.left();
    }
};

int main() {
    int q, n;
    cin >> q;
    TurtleReader reader;
    map<string, shared_ptr<Step>> steps;
    Walker walker;
    while (q--) {
        string name, a, b;
        cin >> name;
        if (name == "home") { walker = Walker(); continue; }
        cin >> a;
        if (name == "read") { getline(cin >> ws, b); steps[a] = reader.read(b); }
        else if (name == "hop") { cin >> n; steps[a] = make_shared<Hop>(n); }
        else if (name == "wrap") { cin >> n >> b; steps[a] = make_shared<Repeat>(n, steps[b]); }
        else if (name == "go") {
            steps[a]->run(walker);
            cout << walker.x << " " << walker.y << " " << "NESW"[walker.way] << "\n";
        } else {
            Scribe scribe;
            steps[a]->run(scribe);
            cout << (scribe.calls.empty() ? "-" : scribe.calls) << "\n";
        }
    }
}
