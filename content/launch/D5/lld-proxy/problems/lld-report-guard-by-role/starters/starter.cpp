#include <bits/stdc++.h>
using namespace std;

class User {
    string current;

public:
    explicit User(string role) : current(move(role)) {}
    string role() const { return current; }
    void setRole(const string& role) { current = role; }
};

struct Report {
    virtual ~Report() = default;
    virtual string title() = 0;
    virtual string read(const string& section) = 0;
    virtual string write(const string& section, const string& text) = 0;
    virtual string clear(const string& section) = 0;
};

class AccessRules {
public:
    void allow(const string& role, const string& action) {} // TODO
    void forbid(const string& role, const string& action) {}
    bool can(const string& role, const string& action) const { return false; }
};

class GuardedReport : public Report {
public:
    GuardedReport(shared_ptr<Report> real, shared_ptr<User> user, shared_ptr<AccessRules> rules) {}
    string title() override { return ""; }
    string read(const string& section) override { return ""; }
    string write(const string& section, const string& text) override { return ""; }
    string clear(const string& section) override { return ""; }
};

// ---- The program around your classes. ----
struct FileReport : Report {
    string name;
    map<string, string> texts;
    vector<string> log;
    explicit FileReport(string name) : name(move(name)) {}
    string title() override { log.push_back("title"); return name + "-report"; }
    string read(const string& section) override {
        log.push_back("read:" + section);
        return texts.count(section) ? texts[section] : "none";
    }

    string write(const string& section, const string& text) override {
        log.push_back("write:" + section);
        texts[section] = text;
        return "saved";
    }

    string clear(const string& section) override {
        log.push_back("clear:" + section);
        return texts.erase(section) ? "cleared" : "none";
    }
};

struct SealedReport : FileReport {
    using FileReport::FileReport;
    string read(const string& section) override { FileReport::read(section); return "sealed"; }
    string write(const string& section, const string& text) override { FileReport::write(section, text); return "sealed"; }
    string clear(const string& section) override { FileReport::clear(section); return "sealed"; }
};

int main() {
    int q;
    cin >> q;
    auto rules = make_shared<AccessRules>();
    map<string, shared_ptr<FileReport>> reports;
    reports["sales"] = make_shared<FileReport>("sales");
    reports["salary"] = make_shared<SealedReport>("salary");
    map<string, shared_ptr<User>> users;
    map<string, shared_ptr<Report>> guards;
    auto guard = [&](const string& name, const string& report) {
        auto& g = guards[name + " " + report];
        if (!g) g = make_shared<GuardedReport>(reports[report], users[name], rules);
        return g;
    };
    while (q--) {
        string cmd, a, b, c, d;
        cin >> cmd >> a;
        if (cmd != "log") cin >> b;
        if (cmd == "allow") rules->allow(a, b);
        else if (cmd == "forbid") rules->forbid(a, b);
        else if (cmd == "can") cout << (rules->can(a, b) ? "yes" : "no") << "\n";
        else if (cmd == "user") {
            if (users.count(a)) users[a]->setRole(b);
            else users[a] = make_shared<User>(b);
        }
        else if (cmd == "title") cout << guard(a, b)->title() << "\n";
        else if (cmd == "read") { cin >> c; cout << guard(a, b)->read(c) << "\n"; }
        else if (cmd == "write") { cin >> c >> d; cout << guard(a, b)->write(c, d) << "\n"; }
        else if (cmd == "clear") { cin >> c; cout << guard(a, b)->clear(c) << "\n"; }
        else if (cmd == "lend") {
            cin >> c >> d;
            cout << GuardedReport(guard(a, c), users[b], rules).read(d) << "\n";
        }
        else {
            auto& log = reports[a]->log;
            if (log.empty()) cout << "-";
            for (size_t k = 0; k < log.size(); k++) cout << (k ? " " : "") << log[k];
            cout << "\n";
            log.clear();
        }
    }
}
