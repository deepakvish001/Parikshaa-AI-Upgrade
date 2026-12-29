#include <bits/stdc++.h>
using namespace std;

class Element;

struct PageNode {
    virtual ~PageNode() = default;
    virtual string render() const = 0;
    virtual vector<Element*> select(const string& tag, const string& cls) = 0;
    virtual bool replace(const PageNode* old, const PageNode& fresh) = 0;
    virtual shared_ptr<PageNode> copy() const = 0;
};

class Text : public PageNode {
public:
    explicit Text(string words) {} // TODO
    string render() const override { return ""; }
    vector<Element*> select(const string& tag, const string& cls) override { return {}; }
    bool replace(const PageNode* old, const PageNode& fresh) override { return false; }
    shared_ptr<PageNode> copy() const override { return nullptr; }
};

class Element : public PageNode {
public:
    Element(string tag, const vector<string>& classes) {}
    void append(shared_ptr<PageNode> node) {}
    void addClass(const string& cls) {}
    string render() const override { return ""; }
    vector<Element*> select(const string& tag, const string& cls) override { return {}; }
    bool replace(const PageNode* old, const PageNode& fresh) override { return false; }
    shared_ptr<PageNode> copy() const override { return nullptr; }
};

// ---- The program around your classes. ----
struct Frame : public PageNode {
    shared_ptr<PageNode> inner;
    string render() const override { return "{" + (inner ? inner->render() : "") + "}"; }
    vector<Element*> select(const string& tag, const string& cls) override {
        return inner ? inner->select(tag, cls) : vector<Element*>();
    }

    bool replace(const PageNode* old, const PageNode& fresh) override {
        if (!inner) return false;
        if (inner.get() != old) return inner->replace(old, fresh);
        inner = fresh.copy();
        return true;
    }

    shared_ptr<PageNode> copy() const override {
        auto twin = make_shared<Frame>();
        if (inner) twin->inner = inner->copy();
        return twin;
    }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<PageNode>> nodes;  // keeps every node alive, also a replaced one
    while (q--) {
        string name, key, a, b, c;
        cin >> name >> key;
        if (name == "element" || name == "text" || name == "frame") {
            cin >> a;
            shared_ptr<PageNode> node = make_shared<Frame>();
            if (name == "text") { cin >> b; node = make_shared<Text>(b); }
            if (name == "element") {
                cin >> b >> c;
                vector<string> classes;
                stringstream words(c);
                if (c != "-") while (getline(words, c, ',')) classes.push_back(c);
                node = make_shared<Element>(b, classes);
            }
            nodes[key] = node;
            if (a == "-") continue;
            if (auto e = dynamic_pointer_cast<Element>(nodes[a])) e->append(node);
            else dynamic_pointer_cast<Frame>(nodes[a])->inner = node;
        }
        else if (name == "render") cout << nodes[key]->render() << "\n";
        else if (name == "replace") {
            cin >> a >> b;
            cout << (nodes[key]->replace(nodes[a].get(), *nodes[b]) ? "replaced" : "absent") << "\n";
        }
        else {
            cin >> a >> b;
            if (name == "mark") cin >> c;
            vector<Element*> found = nodes[key]->select(a, b);
            cout << found.size() << "\n";
            for (Element* e : found) {
                if (name == "mark") e->addClass(c);
                else cout << e->render() << "\n";
            }
        }
    }
}
