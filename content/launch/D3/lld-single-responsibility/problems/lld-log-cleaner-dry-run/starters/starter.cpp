#include <bits/stdc++.h>
using namespace std;

struct LogFile {
    string name;
    int kb, age;
};

struct Remover {
    virtual ~Remover() = default;
    virtual bool remove(const LogFile& file) = 0;
};

class LogChooser {
public:
    int days, keep;
    LogChooser(int days, int keep) : days(days), keep(keep) {}
    vector<LogFile> choose(const vector<LogFile>& files) const { return {}; } // TODO: the choosing belongs here
};

class DryRemover : public Remover {
public:
    bool remove(const LogFile& file) override { return false; }
};

class CleanReport {
    string words;

public:
    explicit CleanReport(string words) : words(move(words)) {}
    string text() const { return words; }
};

// The old cleaner: one loop that chooses, removes and reports.
class LogCleaner {
    LogChooser chooser;

public:
    explicit LogCleaner(LogChooser chooser) : chooser(move(chooser)) {}
    CleanReport run(const vector<LogFile>& files, Remover& remover) const {
        int removed = 0;
        long long freed = 0;
        string failed;
        for (const auto& file : files) {
            if (file.age >= chooser.days) {
                if (remover.remove(file)) {
                    removed++;
                    freed += file.kb;
                } else {
                    failed += " " + file.name;
                }
            }
        }
        return CleanReport("removed " + to_string(removed) + " freed " + to_string(freed) + " failed" +
                           (failed.empty() ? " -" : failed));
    }
};

// ---- The program around your classes. ----
class DiskRemover : public Remover {
    const set<string>& locked;

public:
    set<string> gone;
    explicit DiskRemover(const set<string>& locked) : locked(locked) {}
    bool remove(const LogFile& file) override {
        bool free = !locked.count(file.name);
        cout << (free ? "rm " : "locked ") << file.name << "\n";
        if (free) gone.insert(file.name);
        return free;
    }
};

string names(const vector<LogFile>& files) {
    string s;
    for (const auto& f : files) s += (s.empty() ? "" : " ") + f.name;
    return s.empty() ? "-" : s;
}

int main() {
    int q, a, b;
    cin >> q;
    vector<LogFile> files;
    set<string> locked;
    unique_ptr<LogChooser> chooser;
    unique_ptr<LogCleaner> cleaner;
    while (q--) {
        string name, word;
        cin >> name;
        if (name == "rule") {
            cin >> a >> b;
            chooser = make_unique<LogChooser>(a, b);
            cleaner = make_unique<LogCleaner>(*chooser);
        } else if (name == "file") {
            cin >> word >> a >> b;
            files.push_back({word, a, b});
        } else if (name == "lock") {
            cin >> word;
            locked.insert(word);
        } else if (name == "choose") {
            cout << names(chooser->choose(files)) << "\n";
        } else if (name == "files") {
            cout << names(files) << "\n";
        } else if (name == "dry") {
            DryRemover dry;
            cout << cleaner->run(files, dry).text() << "\n";
        } else {
            DiskRemover disk(locked);
            string text = cleaner->run(files, disk).text();
            cout << text << "\n";
            vector<LogFile> left;
            for (auto& f : files) if (!disk.gone.count(f.name)) left.push_back(f);
            files = left;
        }
    }
}
