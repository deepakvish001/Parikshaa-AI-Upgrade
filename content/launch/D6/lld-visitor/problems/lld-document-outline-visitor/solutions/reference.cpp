#include <bits/stdc++.h>
using namespace std;

class Section;
class Paragraph;
class Picture;

struct DocVisitor {
    virtual ~DocVisitor() = default;
    virtual bool enterSection(const Section&) { return true; }
    virtual void leaveSection(const Section&) {}
    virtual void visitParagraph(const Paragraph&) {}
    virtual void visitPicture(const Picture&) {}
};

struct Node {
    virtual ~Node() = default;
    virtual void accept(DocVisitor& visitor) const = 0;
};

class Section : public Node {
    string title_;
    vector<shared_ptr<Node>> parts;

public:
    explicit Section(string title) : title_(title) {}
    const string& title() const { return title_; }
    void add(shared_ptr<Node> node) { parts.push_back(move(node)); }
    void accept(DocVisitor& visitor) const override {
        if (visitor.enterSection(*this))
            for (const auto& part : parts) part->accept(visitor);
        visitor.leaveSection(*this);
    }
};

class Paragraph : public Node {
    int words_;

public:
    explicit Paragraph(int words) : words_(words) {}
    int words() const { return words_; }
    void accept(DocVisitor& visitor) const override { visitor.visitParagraph(*this); }
};

class Picture : public Node {
    string name_;

public:
    explicit Picture(string name) : name_(name) {}
    const string& name() const { return name_; }
    void accept(DocVisitor& visitor) const override { visitor.visitPicture(*this); }
};

class Outline : public DocVisitor {
    int depth;
    vector<int> numbers = {0};  // the last number used on each open level
    vector<string> all;

public:
    explicit Outline(int depth) : depth(depth) {}
    bool enterSection(const Section& section) override {
        numbers.back()++;
        string line;
        for (int n : numbers) line += (line.empty() ? "" : ".") + to_string(n);
        all.push_back(line + ":" + section.title());
        numbers.push_back(0);
        return (int)numbers.size() <= depth;
    }
    void leaveSection(const Section&) override { numbers.pop_back(); }
    vector<string> lines() const { return all; }
};

class WordCount : public DocVisitor {
    vector<pair<string, int>> sections;
    vector<int> open;  // places of the sections we are inside of

public:
    bool enterSection(const Section& section) override {
        open.push_back((int)sections.size());
        sections.push_back({section.title(), 0});
        return true;
    }
    void leaveSection(const Section&) override {
        int done = open.back();
        open.pop_back();
        if (!open.empty()) sections[open.back()].second += sections[done].second;
    }
    void visitParagraph(const Paragraph& paragraph) override {
        sections[open.back()].second += paragraph.words();
    }
    vector<string> counts() const {
        vector<string> all;
        for (const auto& s : sections) all.push_back(s.first + "=" + to_string(s.second));
        return all;
    }
};

// ---- The program around your classes. ----
struct Trace : public DocVisitor {
    string skip;
    vector<string> calls;
    explicit Trace(string skip) : skip(skip) {}
    bool enterSection(const Section& section) override {
        calls.push_back("<" + section.title());
        return section.title() != skip;
    }
    void leaveSection(const Section& section) override { calls.push_back(">" + section.title()); }
    void visitParagraph(const Paragraph& p) override { calls.push_back("p" + to_string(p.words())); }
    void visitPicture(const Picture& p) override { calls.push_back("@" + p.name()); }
};

int main() {
    int q;
    cin >> q;
    vector<shared_ptr<Section>> docs, path;
    while (q--) {
        string name, word;
        int n;
        cin >> name;
        vector<string> answer;
        auto visit = [&](DocVisitor& v) {
            size_t from = name[0] == 's' ? 0 : docs.size() - 1;
            for (size_t i = from; i < docs.size(); i++) docs[i]->accept(v);
        };
        if (name == "doc") {
            cin >> word;
            path = {make_shared<Section>(word)};
            docs.push_back(path[0]);
        } else if (name == "open") {
            cin >> word;
            auto section = make_shared<Section>(word);
            path.back()->add(section);
            path.push_back(section);
        } else if (name == "close") {
            if (path.size() > 1) path.pop_back();
        } else if (name == "para") {
            cin >> n;
            path.back()->add(make_shared<Paragraph>(n));
        } else if (name == "picture") {
            cin >> word;
            path.back()->add(make_shared<Picture>(word));
        } else {
            if (name == "trace") {
                cin >> word;
                Trace v(word);
                visit(v);
                answer = v.calls;
            } else if (name == "outline" || name == "shelf") {
                cin >> n;
                Outline v(n);
                visit(v);
                answer = v.lines();
            } else {
                WordCount v;
                visit(v);
                answer = v.counts();
            }
            for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
            cout << "\n";
        }
    }
}
