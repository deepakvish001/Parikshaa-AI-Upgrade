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

class Forward : public Step {
    int n;

public:
    explicit Forward(int n) : n(n) {}
    void run(Turtle& turtle) const override { turtle.forward(n); }
};

class Left : public Step {
public:
    void run(Turtle& turtle) const override { turtle.left(); }
};

class Right : public Step {
public:
    void run(Turtle& turtle) const override { turtle.right(); }
};

class Sequence : public Step {
    vector<shared_ptr<Step>> steps;

public:
    explicit Sequence(vector<shared_ptr<Step>> steps) : steps(move(steps)) {}
    void run(Turtle& turtle) const override {
        for (const auto& step : steps) step->run(turtle);
    }
};

class Repeat : public Step {
    int times;
    shared_ptr<Step> body;

public:
    Repeat(int times, shared_ptr<Step> body) : times(times), body(move(body)) {}
    void run(Turtle& turtle) const override {
        for (int i = 0; i < times; i++) body->run(turtle);
    }
};

class TurtleReader {
    // Reads up to the closing bracket, or to the end.
    static shared_ptr<Step> stepsOf(istream& words) {
        vector<shared_ptr<Step>> steps;
        string word, bracket;
        int n;
        while (words >> word && word != "}") {
            if (word == "forward") {
                words >> n;
                steps.push_back(make_shared<Forward>(n));
            } else if (word == "left") {
                steps.push_back(make_shared<Left>());
            } else if (word == "right") {
                steps.push_back(make_shared<Right>());
            } else {
                words >> n >> bracket;
                steps.push_back(make_shared<Repeat>(n, stepsOf(words)));
            }
        }
        return make_shared<Sequence>(move(steps));
    }

public:
    shared_ptr<Step> read(const string& text) {
        istringstream words(text);
        return stepsOf(words);
    }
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
