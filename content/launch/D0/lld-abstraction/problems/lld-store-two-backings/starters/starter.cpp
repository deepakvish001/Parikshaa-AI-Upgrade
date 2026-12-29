#include <bits/stdc++.h>
using namespace std;

struct Store {
    virtual ~Store() = default;
    virtual bool put(const string& key, const string& value) = 0;
    virtual string get(const string& key, const string& fallback) const = 0;
    virtual bool remove(const string& key) = 0;
    virtual vector<string> keys() const = 0;
};

class LineFile {
    vector<string> all;

public:
    void append(const string& line) { all.push_back(line); }
    vector<string> lines() const { return all; }
};

class MemoryStore : public Store {
public:
    bool put(const string& key, const string& value) override { return false; } // TODO
    string get(const string& key, const string& fallback) const override { return ""; }
    bool remove(const string& key) override { return false; }
    vector<string> keys() const override { return {}; }
};

class FileStore : public Store {
public:
    explicit FileStore(LineFile& file) {}
    bool put(const string& key, const string& value) override { return false; }
    string get(const string& key, const string& fallback) const override { return ""; }
    bool remove(const string& key) override { return false; }
    vector<string> keys() const override { return {}; }
};

// ---- The program around your classes. ----
string ask(Store& store, const string& name, const string& a, const string& b) {
    if (name == "put") return store.put(a, b) ? "true" : "false";
    if (name == "get") return store.get(a, b);
    if (name == "remove") return store.remove(a) ? "true" : "false";
    string text;
    for (const string& key : store.keys()) text += (text.empty() ? "" : " ") + key;
    return text.empty() ? "-" : text;
}

int main() {
    int q;
    cin >> q;
    LineFile file;
    MemoryStore memory;
    auto filed = make_unique<FileStore>(file);
    while (q--) {
        string name, a, b;
        cin >> name;
        if (name == "put" || name == "get") cin >> a >> b;
        else if (name == "remove") cin >> a;
        if (name == "open") filed = make_unique<FileStore>(file);
        else if (name == "file") {
            const vector<string> lines = file.lines();
            cout << lines.size() << " " << (lines.empty() ? "-" : lines.back()) << "\n";
        } else {
            const string x = ask(memory, name, a, b), y = ask(*filed, name, a, b);
            cout << (x == y ? x : "memory: " + x + " file: " + y) << "\n";
        }
    }
}
