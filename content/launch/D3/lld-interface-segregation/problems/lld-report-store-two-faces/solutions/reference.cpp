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

struct Report {
    string title, author;
    vector<string> lines;
};

class Reports {
    list<Report> all;
    unordered_map<string, list<Report>::iterator> byTitle;

public:
    const list<Report>& inOrder() const { return all; }
    Report* get(const string& title) const {
        auto it = byTitle.find(title);
        return it == byTitle.end() ? nullptr : &*it->second;
    }
    Report* make(const string& title, const string& author) {
        byTitle[title] = all.insert(all.end(), Report{title, author, {}});
        return &all.back();
    }
    void drop(const string& title) {
        all.erase(byTitle.at(title));
        byTitle.erase(title);
    }
};

class ReaderFace : public ReportReader {
    shared_ptr<const Reports> reports;

public:
    explicit ReaderFace(shared_ptr<const Reports> reports) : reports(move(reports)) {}
    vector<string> titles() const override {
        vector<string> names;
        for (const auto& report : reports->inOrder()) names.push_back(report.title);
        return names;
    }
    vector<string> lines(const string& title) const override {
        const Report* report = reports->get(title);
        return report ? report->lines : vector<string>();
    }
    string authorOf(const string& title) const override {
        const Report* report = reports->get(title);
        return report ? report->author : "-";
    }
};

class WriterFace : public ReportWriter {
    shared_ptr<Reports> reports;
    string author;

public:
    WriterFace(shared_ptr<Reports> reports, string author) : reports(move(reports)), author(move(author)) {}
    bool write(const string& title, const string& line) override {
        Report* report = reports->get(title);
        if (!report) report = reports->make(title, author);
        if (report->author != author) return false;
        report->lines.push_back(line);
        return true;
    }
    bool erase(const string& title) override {
        Report* report = reports->get(title);
        if (!report || report->author != author) return false;
        reports->drop(title);
        return true;
    }
};

class ReportStore {
    shared_ptr<Reports> reports = make_shared<Reports>();

public:
    shared_ptr<ReportReader> reader() { return make_shared<ReaderFace>(reports); }
    shared_ptr<ReportWriter> writer(const string& author) { return make_shared<WriterFace>(reports, author); }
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
