#include <bits/stdc++.h>
using namespace std;

class Folder;

class Node {
public:
    explicit Node(string name) {} // TODO
    virtual ~Node() = default;
    string name() const { return ""; }
    virtual long long size() const = 0;
    string path() const { return ""; }
    string moveTo(Folder* folder) { return ""; }
};

class File : public Node {
public:
    File(string name, long long kb) : Node(name) {}
    long long size() const override { return 0; }
};

class Folder : public Node {
public:
    explicit Folder(string name) : Node(name) {}
    long long size() const override { return 0; }
    vector<string> names() const { return {}; }
};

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
