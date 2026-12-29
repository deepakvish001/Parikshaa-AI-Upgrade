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
    map<string, string> values;

public:
    bool put(const string& key, const string& value) override { return values.insert_or_assign(key, value).second; }
    string get(const string& key, const string& fallback) const override {
        auto it = values.find(key);
        return it == values.end() ? fallback : it->second;
    }
    bool remove(const string& key) override { return values.erase(key) > 0; }
    vector<string> keys() const override {
        vector<string> list;
        for (const auto& [key, value] : values) list.push_back(key);
        return list;
    }
};

class FileStore : public Store {
    LineFile& file;
    MemoryStore now;

public:
    explicit FileStore(LineFile& file) : file(file) {
        for (const string& line : file.lines()) {
            stringstream words(line);
            string what, key, value;
            words >> what >> key >> value;
            if (what == "put") now.put(key, value);
            else now.remove(key);
        }
    }
    bool put(const string& key, const string& value) override {
        file.append("put " + key + " " + value);
        return now.put(key, value);
    }
    string get(const string& key, const string& fallback) const override { return now.get(key, fallback); }
    bool remove(const string& key) override {
        bool there = now.remove(key);
        if (there) file.append("drop " + key);
        return there;
    }
    vector<string> keys() const override { return now.keys(); }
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
