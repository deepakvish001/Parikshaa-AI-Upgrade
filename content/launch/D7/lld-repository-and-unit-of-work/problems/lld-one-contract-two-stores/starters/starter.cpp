#include <bits/stdc++.h>
using namespace std;

struct MemberRepository {
    virtual ~MemberRepository() = default;
    virtual void save(const string& name, int balance) = 0;
    virtual int find(const string& name) const = 0;
    virtual bool remove(const string& name) = 0;
    virtual vector<string> names() const = 0;
};

struct Log {
    virtual ~Log() = default;
    virtual void append(const string& line) = 0;
    virtual vector<string> lines() const = 0;
};

class MapRepository : public MemberRepository {
public:
    void save(const string& name, int balance) override {} // TODO
    int find(const string& name) const override { return 0; }
    bool remove(const string& name) override { return false; }
    vector<string> names() const override { return {}; }
};

class LogRepository : public MemberRepository {
public:
    explicit LogRepository(Log& log) {}
    void save(const string& name, int balance) override {}
    int find(const string& name) const override { return 0; }
    bool remove(const string& name) override { return false; }
    vector<string> names() const override { return {}; }
};

class RepositoryContract {
public:
    string firstBroken(MemberRepository& repository) const { return ""; }
};

// ---- The program around your classes. ----
class PaperLog : public Log {
    vector<string> all;

public:
    void append(const string& line) override { all.push_back(line); }
    vector<string> lines() const override { return all; }
};

struct Zero : MapRepository {
    int find(const string& name) const override { return max(0, MapRepository::find(name)); }
};

struct Liar : MapRepository {
    bool remove(const string& name) override {
        MapRepository::remove(name);
        return true;
    }
};

struct Old : MapRepository {
    void save(const string& name, int balance) override {
        if (find(name) == -1) MapRepository::save(name, balance);
    }
};

struct Keep : MapRepository {
    bool remove(const string& name) override { return find(name) != -1; }
};

struct Adding : MapRepository {
    vector<string> added;
    void save(const string& name, int balance) override {
        if (find(name) == -1) {
            added.erase(std::remove(added.begin(), added.end(), name), added.end());
            added.push_back(name);
        }
        MapRepository::save(name, balance);
    }

    vector<string> names() const override {
        vector<string> there;
        for (const auto& n : added)
            if (find(n) != -1) there.push_back(n);
        return there;
    }
};

string ask(MemberRepository& r, const string& name, const string& who) {
    if (name == "find") return to_string(r.find(who));
    if (name == "remove") return r.remove(who) ? "yes" : "no";
    string line;
    for (const auto& n : r.names()) line += (line.empty() ? "" : " ") + n;
    return line.empty() ? "-" : line;
}

int main() {
    int q;
    cin >> q;
    auto paper = make_unique<PaperLog>();
    auto mapped = make_unique<MapRepository>();
    auto logged = make_unique<LogRepository>(*paper);
    while (q--) {
        string name, who;
        cin >> name;
        if (name == "new") {
            logged.reset();
            paper = make_unique<PaperLog>();
            mapped = make_unique<MapRepository>();
            logged = make_unique<LogRepository>(*paper);
        } else if (name == "reopen") {
            logged = make_unique<LogRepository>(*paper);
        } else if (name == "save") {
            int balance;
            cin >> who >> balance;
            mapped->save(who, balance);
            logged->save(who, balance);
        } else if (name == "lines") {
            auto lines = paper->lines();
            cout << lines.size() << (lines.empty() ? "" : " " + lines.back()) << "\n";
        } else if (name == "check") {
            cin >> who;
            PaperLog empty;
            unique_ptr<MemberRepository> r;
            if (who == "map") r = make_unique<MapRepository>();
            else if (who == "log") r = make_unique<LogRepository>(empty);
            else if (who == "zero") r = make_unique<Zero>();
            else if (who == "liar") r = make_unique<Liar>();
            else if (who == "old") r = make_unique<Old>();
            else if (who == "keep") r = make_unique<Keep>();
            else r = make_unique<Adding>();
            cout << RepositoryContract().firstBroken(*r) << "\n";
        } else {
            if (name != "names") cin >> who;
            string x = ask(*mapped, name, who), y = ask(*logged, name, who);
            cout << (x == y ? x : "map " + x + " log " + y) << "\n";
        }
    }
}
