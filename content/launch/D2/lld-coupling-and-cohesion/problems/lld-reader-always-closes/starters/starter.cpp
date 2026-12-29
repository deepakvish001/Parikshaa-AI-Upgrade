#include <bits/stdc++.h>
using namespace std;

struct Store {
    virtual ~Store() = default;
    virtual int open(const string& name) = 0;
    virtual bool next(int handle, string& line) = 0;
    virtual void close(int handle) = 0;
};

class LogFile {
    Store& store;
    int handle = 0;
public:
    explicit LogFile(Store& store) : store(store) {}
    bool open(const string& name) {
        handle = store.open(name);
        return handle != 0;
    }

    bool nextLine(string& line) { return store.next(handle, line); }
    void close() {
        store.close(handle);
        handle = 0;
    }
};

class SafeReader {
    LogFile file;
public:
    explicit SafeReader(Store& store) : file(store) {}
    bool each(const string& name, const function<bool(const string&)>& task) {
        return false; // TODO: then build the other methods on it, and LogFile can go
    }

    int count(const string& name) {
        if (!file.open(name)) return -1;
        int lines = 0;
        string line;
        while (file.nextLine(line)) lines++;
        file.close();
        return lines;
    }

    vector<string> first(const string& name, int n) { return {}; }
};

// ---- The program around your classes. ----
struct PrintedStore : Store {
    map<string, vector<string>> files;
    map<int, pair<string, size_t>> opened;
    int last = 0, reads = 0;

    int open(const string& name) override {
        bool known = files.count(name) > 0;
        cout << (known ? "open " : "missing ") << name << "\n";
        if (!known) return 0;
        opened[++last] = {name, 0};
        return last;
    }

    bool next(int handle, string& line) override {
        reads++;
        auto it = opened.find(handle);
        if (it == opened.end()) {
            cout << "misuse\n";
            return false;
        }
        const vector<string>& lines = files[it->second.first];
        if (it->second.second >= lines.size()) return false;
        line = lines[it->second.second++];
        return true;
    }

    void close(int handle) override {
        auto it = opened.find(handle);
        if (it == opened.end()) {
            cout << "misuse\n";
            return;
        }
        cout << "close " << it->second.first << "\n";
        opened.erase(it);
    }
};

int findWord(SafeReader& reader, const string& name, const string& word) {
    int seen = 0, at = 0;
    reader.each(name, [&](const string& line) {
        seen++;
        if (line == word) at = seen;
        return at == 0;
    });

    return at;
}

string check(SafeReader& reader, const string& name, const string& word) {
    try {
        bool found = reader.each(name, [&](const string& line) {
            if (line == word) throw invalid_argument(line);
            return true;
        });
        return found ? "clean" : "no file";
    } catch (const invalid_argument& error) {
        return string("error ") + error.what();
    }
}

int pairsOf(SafeReader& reader, const string& a, const string& b) {
    int equal = 0;
    reader.each(a, [&](const string& x) {
        reader.each(b, [&](const string& y) {
            equal += x == y;
            return true;
        });
        return true;
    });

    return equal;
}

int main() {
    PrintedStore store;
    SafeReader reader(store);
    string row;
    getline(cin, row);
    for (int q = stoi(row); q > 0; q--) {
        getline(cin, row);
        istringstream in(row);
        string kind, a, b;
        in >> kind >> a;
        if (kind == "file") {
            vector<string> lines;
            while (in >> b) lines.push_back(b);
            store.files[a] = lines;
            continue;
        }
        in >> b;
        // the answer is worked out first, so that the store's lines come before it
        if (kind == "count") { int lines = reader.count(a); cout << lines << "\n"; }
        else if (kind == "first") {
            vector<string> lines = reader.first(a, stoi(b));
            for (size_t i = 0; i < lines.size(); i++) cout << (i ? " " : "") << lines[i];
            cout << (lines.empty() ? "-\n" : "\n");
        }
        else if (kind == "find") { int at = findWord(reader, a, b); cout << at << "\n"; }
        else if (kind == "check") { string answer = check(reader, a, b); cout << answer << "\n"; }
        else if (kind == "pairs") { int equal = pairsOf(reader, a, b); cout << equal << "\n"; }
        else cout << "reads " << store.reads << " open " << store.opened.size() << "\n";
    }
}
