#include <bits/stdc++.h>
using namespace std;

struct Log {
    vector<string> words;
    void add(const string& word) { words.push_back(word); }
};

class Build {
public:
    virtual ~Build() = default;
    string run() {
        const vector<pair<string, function<void()>>> steps = {
            {"fetch", [this] { fetch(); }},
            {"compile", [this] { compile(); }},
            {"test", [this] { test(); }},
            {"pack", [this] { pack(); }},
        };
        string result = "ok";
        for (const auto& [name, step] : steps) {
            if (skips(name)) continue;
            try {
                step();
            } catch (const invalid_argument&) {
                result = "failed-" + name;
                break;
            }
        }
        try {
            clean();
        } catch (const invalid_argument&) {
            if (result == "ok") result = "failed-clean";
        }
        return result;
    }

protected:
    virtual bool skips(const string&) { return false; }
    virtual void fetch() {}
    virtual void compile() = 0;
    virtual void test() {}
    virtual void pack() = 0;
    virtual void clean() {}
};

class LibraryBuild : public Build {
    Log& log;

public:
    explicit LibraryBuild(Log& log) : log(log) {}

protected:
    void compile() override { log.add("compile"); }
    void test() override { log.add("test"); }
    void pack() override { log.add("pack"); }
    void clean() override { log.add("clean"); }
};

class QuickBuild : public LibraryBuild {
public:
    using LibraryBuild::LibraryBuild;

protected:
    bool skips(const string& step) override { return step == "test"; }
};

// ---- The program around your classes. ----
class ScriptBuild : public Build {
    Log& log;
    string skipped, failing;

    static bool has(const string& list, const string& name) {
        return ("," + list + ",").find("," + name + ",") != string::npos;
    }
    void step(const string& name) {
        log.add(name);
        if (has(failing, name)) throw invalid_argument(name);
    }

public:
    ScriptBuild(Log& log, string skipped, string failing) : log(log), skipped(skipped), failing(failing) {}

protected:
    bool skips(const string& name) override { return has(skipped, name); }
    void fetch() override { step("fetch"); }
    void compile() override { step("compile"); }
    void test() override { step("test"); }
    void pack() override { step("pack"); }
    void clean() override { step("clean"); }
};

class ChangedBuild : public Build {
    Log& log;
    bool fresh, idle = false;

public:
    ChangedBuild(Log& log, bool fresh) : log(log), fresh(fresh) {}

protected:
    bool skips(const string& step) override { return idle && (step == "test" || step == "pack"); }
    void compile() override { log.add("compile"); idle = !fresh; }
    void test() override { log.add("test"); }
    void pack() override { log.add("pack"); }
    void clean() override { log.add("clean"); idle = false; }
};

int main() {
    int q;
    cin >> q;
    Log log;
    shared_ptr<Build> build;
    while (q--) {
        string name, a, b;
        cin >> name;
        if (name == "library") build = make_shared<LibraryBuild>(log);
        else if (name == "quick") build = make_shared<QuickBuild>(log);
        else if (name == "script") { cin >> a >> b; build = make_shared<ScriptBuild>(log, a, b); }
        else if (name == "changed") { cin >> a; build = make_shared<ChangedBuild>(log, a == "1"); }
        log.words.clear();
        string result = build->run();
        for (const string& word : log.words) cout << word << " ";
        cout << result << "\n";
    }
}
