#include <bits/stdc++.h>
using namespace std;

struct Section;

struct Part {
    using Home = vector<unique_ptr<Part>>;
    const string name;
    Section* parent = nullptr;  // looks up only; the parent owns this part

    explicit Part(const string& name) : name(name) {}
    virtual ~Part() = default;
    virtual Home* homeIn(Section& section) const = 0;
    virtual string number() const = 0;
    virtual void walk(vector<const Part*>& out) const { out.push_back(this); }
    int place() const {
        const Home& home = *homeIn(*parent);
        return find_if(home.begin(), home.end(), [&](const auto& x) { return x.get() == this; }) - home.begin();
    }
};

struct Section : Part {
    Home paragraphs, sections;

    using Part::Part;
    Home* homeIn(Section& section) const override { return &section.sections; }
    string number() const override {
        return (parent->parent ? parent->number() + "." : "") + to_string(place() + 1);
    }
    void walk(vector<const Part*>& out) const override {
        Part::walk(out);
        for (const auto& x : paragraphs) x->walk(out);
        for (const auto& x : sections) x->walk(out);
    }
};

struct Paragraph : Part {
    using Part::Part;
    Home* homeIn(Section& section) const override { return section.parent ? &section.paragraphs : nullptr; }
    string number() const override { return parent->number() + "p" + to_string(place() + 1); }
};

class Document {
    unique_ptr<Section> top = make_unique<Section>("-");
    map<string, Part*> parts;
    map<string, Section*> sections{{"-", top.get()}};

    Section* section(const string& name) const {
        auto it = sections.find(name);
        return it == sections.end() ? nullptr : it->second;
    }
    bool add(unique_ptr<Part> part, const string& under) {
        Section* target = section(under);
        Part::Home* home = target ? part->homeIn(*target) : nullptr;
        if (!home || parts.count(part->name)) return false;
        part->parent = target;
        parts[part->name] = part.get();
        home->push_back(std::move(part));
        return true;
    }
    unique_ptr<Part> takeOut(Part* part) {
        Part::Home& home = *part->homeIn(*part->parent);
        auto it = home.begin() + part->place();
        unique_ptr<Part> out = std::move(*it);
        home.erase(it);
        return out;
    }

public:
    bool addSection(const string& name, const string& under) {
        auto made = make_unique<Section>(name);
        Section* raw = made.get();
        if (!add(std::move(made), under)) return false;
        sections[name] = raw;
        return true;
    }
    bool addParagraph(const string& name, const string& under) { return add(make_unique<Paragraph>(name), under); }
    bool move(const string& name, const string& under, int place) {
        Section* target = section(under);
        if (!parts.count(name) || !target) return false;
        Part* part = parts[name];
        for (Section* above = target; above; above = above->parent)
            if (above == part) return false;
        Part::Home* home = part->homeIn(*target);
        if (!home || place > (int)home->size() - (part->parent == target) + 1) return false;
        auto taken = takeOut(part);
        part->parent = target;
        home->insert(home->begin() + place - 1, std::move(taken));
        return true;
    }
    bool remove(const string& name) {
        if (!parts.count(name)) return false;
        auto taken = takeOut(parts[name]);
        vector<const Part*> gone;
        taken->walk(gone);
        for (const Part* x : gone) {
            parts.erase(x->name);
            sections.erase(x->name);
        }
        return true;
    }
    string numberOf(const string& name) const {
        auto it = parts.find(name);
        return it == parts.end() ? "" : it->second->number();
    }
    vector<string> outline() const {
        vector<const Part*> all;
        top->walk(all);
        vector<string> texts;
        for (const Part* x : all)
            if (x != top.get()) texts.push_back(x->number() + ":" + x->name);
        return texts;
    }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, Document> docs;
    Document* doc = &docs["main"];
    while (q--) {
        string name, a, b;
        cin >> name;
        if (name == "outline") {
            string text;
            for (const string& x : doc->outline()) text += (text.empty() ? "" : " ") + x;
            cout << (text.empty() ? "-" : text) << "\n";
            continue;
        }
        cin >> a;
        if (name == "open") { doc = &docs[a]; continue; }
        if (name == "number") {
            string number = doc->numberOf(a);
            cout << (number.empty() ? "none" : number) << "\n";
            continue;
        }
        bool done;
        if (name == "remove") done = doc->remove(a);
        else {
            cin >> b;
            if (name == "section") done = doc->addSection(a, b);
            else if (name == "para") done = doc->addParagraph(a, b);
            else {
                int place;
                cin >> place;
                done = doc->move(a, b, place);
            }
        }
        cout << (done ? "yes" : "no") << "\n";
    }
}
