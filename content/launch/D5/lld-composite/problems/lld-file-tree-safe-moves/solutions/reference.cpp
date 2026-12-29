#include <bits/stdc++.h>
using namespace std;

class Folder;

class Node {
    string label;
    Node* folder = nullptr;

public:
    explicit Node(string name) : label(move(name)) {}
    virtual ~Node() = default;
    string name() const { return label; }
    virtual long long size() const = 0;
    string path() const { return folder ? folder->path() + "/" + label : label; }
    string moveTo(Folder* target);
};

class File : public Node {
    long long kb;

public:
    File(string name, long long kb) : Node(move(name)), kb(kb) {}
    long long size() const override { return kb; }
};

class Folder : public Node {
    vector<Node*> nodes;

public:
    explicit Folder(string name) : Node(move(name)) {}
    long long size() const override {
        long long sum = 0;
        for (const Node* n : nodes) sum += n->size();
        return sum;
    }
    vector<string> names() const {
        vector<string> out;
        for (const Node* n : nodes) out.push_back(n->name());
        return out;
    }
    void take(Node* node) { nodes.push_back(node); }
    void letGo(Node* node) { nodes.erase(find(nodes.begin(), nodes.end(), node)); }
};

string Node::moveTo(Folder* target) {
    for (Node* up = target; up; up = up->folder) if (up == this) return "loop";
    if (folder == target) return "ok";
    for (const string& other : target->names()) if (other == label) return "taken";
    if (folder) static_cast<Folder*>(folder)->letGo(this);
    target->take(this);
    folder = target;
    return "ok";
}

// ---- The program around your classes. ----
class LogFile : public Node {
public:
    long long kb;
    LogFile(string name, long long kb) : Node(name), kb(kb) {}
    long long size() const override { return kb; }
};

int main() {
    int q;
    cin >> q;
    map<string, unique_ptr<Node>> nodes;
    while (q--) {
        string name, key, word;
        long long kb;
        cin >> name >> key;
        if (name == "file") { cin >> word >> kb; nodes[key] = make_unique<File>(word, kb); }
        else if (name == "folder") { cin >> word; nodes[key] = make_unique<Folder>(word); }
        else if (name == "log") { cin >> word >> kb; nodes[key] = make_unique<LogFile>(word, kb); }
        else if (name == "move") { cin >> word; cout << nodes[key]->moveTo(dynamic_cast<Folder*>(nodes[word].get())) << "\n"; }
        else if (name == "size") cout << nodes[key]->size() << "\n";
        else if (name == "path") cout << nodes[key]->path() << "\n";
        else if (name == "names") {
            string line;
            for (const string& n : dynamic_cast<Folder*>(nodes[key].get())->names()) line += (line.empty() ? "" : " ") + n;
            cout << (line.empty() ? "-" : line) << "\n";
        }
        else { cin >> kb; dynamic_cast<LogFile*>(nodes[key].get())->kb += kb; }
    }
}
