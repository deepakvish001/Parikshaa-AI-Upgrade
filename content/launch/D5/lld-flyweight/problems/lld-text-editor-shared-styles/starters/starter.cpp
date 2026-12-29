#include <bits/stdc++.h>
using namespace std;

struct Style {
    virtual ~Style() = default;
    virtual string name() const = 0;
};

struct StyleMaker {
    virtual ~StyleMaker() = default;
    virtual shared_ptr<Style> make(const string& font, int size) = 0;
    virtual void drop(shared_ptr<Style> style) = 0;
};

class StylePool {
public:
    explicit StylePool(shared_ptr<StyleMaker> maker) {} // TODO
    int size() const { return 0; }
};

class StyledText {
public:
    explicit StyledText(shared_ptr<StylePool> pool) {}
    void append(const string& text, const string& font, int size) {}
    bool format(int first, int last, const string& font, int size) { return false; }
    bool erase(int first, int last) { return false; }
    vector<string> runs() const { return {}; }
};

// ---- The program around your classes. ----
struct LiveStyle : Style {
    string text;
    explicit LiveStyle(string text) : text(text) {}
    string name() const override { return text; }
};

struct CountingMaker : StyleMaker {
    int made = 0, dropped = 0;
    shared_ptr<Style> make(const string& font, int size) override {
        made++;
        return make_shared<LiveStyle>(font + "/" + to_string(size));
    }

    void drop(shared_ptr<Style> style) override {
        dropped++;
        static_pointer_cast<LiveStyle>(style)->text = "gone";
    }
};

int main() {
    int q;
    cin >> q;
    auto maker = make_shared<CountingMaker>();
    auto pool = make_shared<StylePool>(maker);
    map<string, shared_ptr<StyledText>> texts;
    auto text = texts["main"] = make_shared<StyledText>(pool);
    while (q--) {
        string name, a, b;
        int x, y, size;
        cin >> name;
        if (name == "text") {
            cin >> a;
            if (!texts.count(a)) texts[a] = make_shared<StyledText>(pool);
            text = texts[a];
        }
        else if (name == "append") { cin >> a >> b >> size; text->append(a, b, size); }
        else if (name == "format") { cin >> x >> y >> b >> size; cout << (text->format(x, y, b, size) ? "yes" : "no") << "\n"; }
        else if (name == "erase") { cin >> x >> y; cout << (text->erase(x, y) ? "yes" : "no") << "\n"; }
        else if (name == "runs") {
            string line;
            for (const string& run : text->runs()) line += (line.empty() ? "" : " ") + run;
            cout << (line.empty() ? "-" : line) << "\n";
        }
        else cout << maker->made << " " << maker->dropped << " " << pool->size() << "\n";
    }
}
