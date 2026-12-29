#include <bits/stdc++.h>
using namespace std;

struct Parser {
    virtual ~Parser() = default;
    virtual vector<string> parse(const string& content) const = 0;
};

class SplitParser : public Parser {
public:
    explicit SplitParser(char separator) {} // TODO
    vector<string> parse(const string& content) const override { return {}; }
};

class WholeParser : public Parser {
public:
    vector<string> parse(const string& content) const override { return {}; }
};

class Importer {
public:
    virtual ~Importer() = default;
    virtual unique_ptr<Parser> createParser(const string& fileName) { return nullptr; }
    virtual unique_ptr<Parser> defaultParser() { return nullptr; }
    int load(const string& fileName, const string& content) { return 0; }
    vector<string> fields(const string& fileName) const { return {}; }
};

class OfficeImporter : public Importer {
};

// ---- The program around your classes. ----
class LengthParser : public Parser {
public:
    vector<string> parse(const string& content) const override { return {to_string(content.size())}; }
};

class AuditImporter : public Importer {
public:
    int asked = 0;
    unique_ptr<Parser> createParser(const string& fileName) override {
        size_t n = fileName.size();
        if (n >= 4 && fileName.substr(n - 4) == ".log") return make_unique<WholeParser>();
        return Importer::createParser(fileName);
    }

    unique_ptr<Parser> defaultParser() override {
        asked++;
        return make_unique<LengthParser>();
    }
};

int main() {
    int q;
    cin >> q;
    Importer plain;
    OfficeImporter office;
    AuditImporter audit;
    map<string, Importer*> importers = {{"plain", &plain}, {"office", &office}, {"audit", &audit}};
    while (q--) {
        string name, who, file, content;
        cin >> name;
        if (name == "load") {
            cin >> who >> file >> content;
            cout << importers[who]->load(file, content) << "\n";
        } else if (name == "fields") {
            cin >> who >> file;
            vector<string> got = importers[who]->fields(file);
            string all;
            for (const string& s : got) all += (all.empty() ? "" : " ") + s;
            cout << (all.empty() ? "-" : all) << "\n";
        } else {
            cout << audit.asked << "\n";
        }
    }
}
