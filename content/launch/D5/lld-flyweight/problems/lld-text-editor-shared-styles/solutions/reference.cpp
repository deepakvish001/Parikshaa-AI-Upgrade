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
    struct Entry {
        shared_ptr<Style> style;
        int uses = 0;
    };
    shared_ptr<StyleMaker> maker;
    map<string, Entry> styles;

public:
    explicit StylePool(shared_ptr<StyleMaker> maker) : maker(maker) {}
    shared_ptr<Style> get(const string& font, int size) {
        Entry& entry = styles[font + "/" + to_string(size)];
        if (!entry.style) entry.style = maker->make(font, size);
        return entry.style;
    }
    void hold(const shared_ptr<Style>& style) { styles[style->name()].uses++; }
    void release(const shared_ptr<Style>& style) {
        auto it = styles.find(style->name());
        if (--it->second.uses > 0) return;
        styles.erase(it);
        maker->drop(style);
    }
    int size() const { return (int)styles.size(); }
};

class StyledText {
    struct Run {
        string letters;
        shared_ptr<Style> style;
    };
    shared_ptr<StylePool> pool;
    vector<Run> row;

    int length() const {
        int sum = 0;
        for (const Run& run : row) sum += (int)run.letters.size();
        return sum;
    }
    bool inside(int first, int last) const { return 1 <= first && first <= last && last <= length(); }
    vector<Run> part(int first, int last) const {
        vector<Run> pieces;
        int before = 0;
        for (const Run& run : row) {
            int from = max(0, first - 1 - before), to = min((int)run.letters.size(), last - before);
            if (from < to) pieces.push_back(Run{run.letters.substr(from, to - from), run.style});
            before += (int)run.letters.size();
        }
        return pieces;
    }
    void set(vector<Run> pieces, const vector<Run>& more) {
        pieces.insert(pieces.end(), more.begin(), more.end());
        vector<Run> joined;
        for (const Run& run : pieces) {
            if (!joined.empty() && joined.back().style == run.style) joined.back().letters += run.letters;
            else joined.push_back(run);
        }
        for (const Run& run : joined) pool->hold(run.style);
        for (const Run& run : row) pool->release(run.style);
        row = joined;
    }

public:
    explicit StyledText(shared_ptr<StylePool> pool) : pool(pool) {}
    void append(const string& text, const string& font, int size) { set(row, {Run{text, pool->get(font, size)}}); }
    bool format(int first, int last, const string& font, int size) {
        if (!inside(first, last)) return false;
        Run middle{"", pool->get(font, size)};
        for (const Run& run : part(first, last)) middle.letters += run.letters;
        vector<Run> left = part(1, first - 1);
        left.push_back(middle);
        set(left, part(last + 1, length()));
        return true;
    }
    bool erase(int first, int last) {
        if (!inside(first, last)) return false;
        set(part(1, first - 1), part(last + 1, length()));
        return true;
    }
    vector<string> runs() const {
        vector<string> texts;
        for (const Run& run : row) texts.push_back(run.letters + ":" + run.style->name());
        return texts;
    }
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
