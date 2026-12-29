#include <bits/stdc++.h>
using namespace std;

class Glyph {
    string letter, font;

public:
    Glyph(string letter, string font) : letter(letter), font(font) {}
    string draw(int place) const { return letter + "/" + font + "@" + to_string(place); }
};

struct Foundry {
    virtual ~Foundry() = default;
    virtual shared_ptr<Glyph> cast(const string& letter, const string& font) = 0;
};

class GlyphShelf {
public:
    explicit GlyphShelf(shared_ptr<Foundry> foundry) {} // TODO
    shared_ptr<Glyph> get(const string& letter, const string& font) { return nullptr; }
};

class Page {
public:
    explicit Page(shared_ptr<GlyphShelf> shelf) {}
    void type(const string& letter, const string& font) {}
    shared_ptr<Glyph> glyphAt(int place) const { return nullptr; }
    vector<string> draw() const { return {}; }
};

// ---- The program around your classes. ----
struct NotingFoundry : Foundry {
    vector<string> notes;
    shared_ptr<Glyph> cast(const string& letter, const string& font) override {
        notes.push_back(letter + ":" + font);
        return make_shared<Glyph>(letter, font);
    }
};

void show(const vector<string>& words) {
    if (words.empty()) cout << "-";
    for (size_t i = 0; i < words.size(); i++) cout << (i ? " " : "") << words[i];
    cout << "\n";
}

int main() {
    int q;
    cin >> q;
    auto foundry = make_shared<NotingFoundry>();
    auto shelf = make_shared<GlyphShelf>(foundry);
    Page page(shelf);
    while (q--) {
        string name, letter, font;
        cin >> name;
        if (name == "type") { cin >> letter >> font; page.type(letter, font); }
        else if (name == "page") page = Page(shelf);
        else if (name == "shelf") {
            foundry = make_shared<NotingFoundry>();
            shelf = make_shared<GlyphShelf>(foundry);
            page = Page(shelf);
        } else if (name == "same") {
            int i, j;
            cin >> i >> j;
            cout << (page.glyphAt(i) == page.glyphAt(j) ? "yes" : "no") << "\n";
        } else show(name == "draw" ? page.draw() : foundry->notes);
    }
}
