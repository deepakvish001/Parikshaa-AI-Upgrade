#include <bits/stdc++.h>
using namespace std;

struct ReportReader {
    virtual ~ReportReader() = default;
    virtual vector<string> titles() const = 0;
    virtual vector<string> lines(const string& title) const = 0;
    virtual string authorOf(const string& title) const = 0;
};

struct ReportWriter {
    virtual ~ReportWriter() = default;
    virtual bool write(const string& title, const string& line) = 0;
    virtual bool erase(const string& title) = 0;
};

// Today one object plays both roles.
class BothRoles : public ReportReader, public ReportWriter {
    vector<string> order;
    map<string, vector<string>> reports;
    map<string, string> authors;

public:
    string author = "-";
    vector<string> titles() const override { return order; }
    vector<string> lines(const string& title) const override {
        auto it = reports.find(title);
        return it == reports.end() ? vector<string>() : it->second;
    }

    string authorOf(const string& title) const override {
        auto it = authors.find(title);
        return it == authors.end() ? "-" : it->second;
    }

    bool write(const string& title, const string& line) override {
        if (authors.emplace(title, author).second) order.push_back(title);
        if (authors[title] != author) return false;
        reports[title].push_back(line);
        return true;
    }

    bool erase(const string& title) override {
        if (authorOf(title) != author) return false;
        order.erase(find(order.begin(), order.end(), title));
        reports.erase(title);
        authors.erase(title);
        return true;
    }
};

class ReportStore {
    shared_ptr<BothRoles> all = make_shared<BothRoles>();

public:
    shared_ptr<ReportReader> reader() { return all; }
    shared_ptr<ReportWriter> writer(const string& author) {
        all->author = author;
        return all;
    }
};

// ---- The program around your classes. ----
struct Office {
    ReportStore store;
    shared_ptr<ReportReader> reader = store.reader();
    map<string, shared_ptr<ReportWriter>> writers;
    shared_ptr<ReportWriter> writer(const string& author) {
        auto& w = writers[author];
        if (!w) w = store.writer(author);
        return w;
    }
};

string show(const vector<string>& words) {
    string text;
    for (const auto& w : words) text += (text.empty() ? "" : " ") + w;
    return text.empty() ? "-" : text;
}

int main() {
    int q;
    cin >> q;
    map<string, unique_ptr<Office>> offices;
    offices["main"] = make_unique<Office>();
    Office* now = offices["main"].get();
    while (q--) {
        string what, a, title, line;
        cin >> what;
        if (what != "titles") cin >> a;
        if (what == "use") {
            auto& office = offices[a];
            if (!office) office = make_unique<Office>();
            now = office.get();
        } else if (what == "write") {
            cin >> title >> line;
            cout << (now->writer(a)->write(title, line) ? "ok" : "no") << "\n";
        } else if (what == "erase") {
            cin >> title;
            cout << (now->writer(a)->erase(title) ? "ok" : "no") << "\n";
        } else if (what == "titles") cout << show(now->reader->titles()) << "\n";
        else if (what == "lines") cout << show(now->reader->lines(a)) << "\n";
        else if (what == "by") cout << now->reader->authorOf(a) << "\n";
        else if (what == "spoil") {
            auto titles = now->reader->titles(), lines = now->reader->lines(a);
            titles.push_back("junk");
            lines.push_back("junk");
        } else {
            bool r = dynamic_pointer_cast<ReportWriter>(now->reader) != nullptr;
            bool w = dynamic_pointer_cast<ReportReader>(now->writer(a)) != nullptr;
            cout << "reader " << (r ? "both" : "read") << " writer " << (w ? "both" : "write") << "\n";
        }
    }
}
