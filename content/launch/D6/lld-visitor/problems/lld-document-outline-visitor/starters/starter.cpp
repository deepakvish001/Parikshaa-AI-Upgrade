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

public:
    explicit Section(string title) : title_(title) {} // TODO
    const string& title() const { return title_; }
    void add(shared_ptr<Node> node) {}
    void accept(DocVisitor& visitor) const override {}
};

class Paragraph : public Node {
    int words_;

public:
    explicit Paragraph(int words) : words_(words) {}
    int words() const { return words_; }
    void accept(DocVisitor& visitor) const override {}
};

class Picture : public Node {
    string name_;

public:
    explicit Picture(string name) : name_(name) {}
    const string& name() const { return name_; }
    void accept(DocVisitor& visitor) const override {}
};

class Outline : public DocVisitor {
public:
    explicit Outline(int depth) {}
    vector<string> lines() const { return {}; }
};

class WordCount : public DocVisitor {
public:
    vector<string> counts() const { return {}; }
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
