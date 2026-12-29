#include <bits/stdc++.h>
using namespace std;

struct Store {
    virtual ~Store() = default;
    virtual void save(const string& record) = 0;
    virtual void close(int saved) = 0;
};

class Importer {
    Store& store;

public:
    explicit Importer(Store& store) : store(store) {}
    virtual ~Importer() = default;
    int run(const vector<string>& rows) {
        int saved = 0;
        for (const string& row : rows) {
            string record = parse(row);
            if (!record.empty()) record = change(record);
            if (record.empty()) continue;
            store.save(record);
            saved++;
        }
        store.close(saved);
        return saved;
    }

protected:
    virtual string parse(const string& row) = 0;
    virtual string change(const string& record) { return record; }
};

class PlainImporter : public Importer {
public:
    using Importer::Importer;

protected:
    string parse(const string& row) override { return row; }
};

class PairImporter : public Importer {
public:
    using Importer::Importer;

protected:
    string parse(const string& row) override {
        size_t at = row.find('=');
        if (at == string::npos || at == 0 || at + 1 == row.size() || at != row.rfind('=')) return "";
        return row.substr(0, at) + ":" + row.substr(at + 1);
    }
};

// ---- The program around your classes. ----
struct Notebook : Store {
    vector<string> words;
    void save(const string& record) override { words.push_back(record); }
    void close(int saved) override { words.push_back("closed-" + to_string(saved)); }
};

struct FirstImporter : Importer {
    using Importer::Importer;
    string parse(const string& row) override { return row.substr(0, 1); }
};

struct TaggedImporter : PairImporter {
    using PairImporter::PairImporter;
    string change(const string& record) override { return "vip-" + record; }
};

struct OnceImporter : PlainImporter {
    set<string> seen;
    using PlainImporter::PlainImporter;
    string change(const string& record) override { return seen.insert(record).second ? record : ""; }
};

int main() {
    Notebook store;
    map<string, shared_ptr<Importer>> kinds;
    kinds["plain"] = make_shared<PlainImporter>(store);
    kinds["pair"] = make_shared<PairImporter>(store);
    kinds["first"] = make_shared<FirstImporter>(store);
    kinds["tagged"] = make_shared<TaggedImporter>(store);
    kinds["once"] = make_shared<OnceImporter>(store);
    int q, k;
    string kind;
    cin >> q;
    while (q--) {
        cin >> kind >> k;
        vector<string> rows(k);
        for (string& row : rows) cin >> row;
        store.words.clear();
        cout << kinds[kind]->run(rows);
        for (const string& word : store.words) cout << " " << word;
        cout << "\n";
    }
}
