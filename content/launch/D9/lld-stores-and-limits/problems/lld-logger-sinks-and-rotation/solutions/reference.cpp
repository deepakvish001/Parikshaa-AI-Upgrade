#include <bits/stdc++.h>
using namespace std;

struct Sink {
    virtual ~Sink() = default;
    virtual void write(const string& line) = 0;
};

struct LineFormat {
    virtual ~LineFormat() = default;
    virtual string format(const string& level, const string& text) = 0;
};

class PlainFormat : public LineFormat {
public:
    string format(const string& level, const string& text) override { return level + ": " + text; }
};

class ShortFormat : public LineFormat {
public:
    string format(const string& level, const string& text) override {
        return string(1, static_cast<char>(toupper(level[0]))) + " " + text;
    }
};

class Logger {
    struct Target {
        shared_ptr<Sink> sink;
        shared_ptr<LineFormat> format;
        int least;
    };
    vector<Target> targets;

    static int rankOf(const string& level) {
        static const vector<string> levels = {"debug", "info", "warn", "error"};
        return static_cast<int>(find(levels.begin(), levels.end(), level) - levels.begin());
    }

public:
    void attach(shared_ptr<Sink> sink, shared_ptr<LineFormat> format, const string& least) {
        targets.push_back({move(sink), move(format), rankOf(least)});
    }
    int log(const string& level, const string& text) {
        int taken = 0;
        for (const Target& target : targets) {
            if (rankOf(level) < target.least) continue;
            target.sink->write(target.format->format(level, text));
            taken++;
        }
        return taken;
    }
};

class RollingFile : public Sink {
    int limit, keep, size = 0;
    deque<vector<string>> kept{1};

    void startFile() {
        kept.emplace_back();
        size = 0;
        if (static_cast<int>(kept.size()) > keep + 1) kept.pop_front();
    }

public:
    RollingFile(int limit, int keep) : limit(limit), keep(keep) {}
    void write(const string& line) override {
        int length = static_cast<int>(line.size());
        if (!kept.back().empty() && size + length > limit) startFile();
        kept.back().push_back(line);
        size += length;
    }
    vector<vector<string>> files() const { return {kept.begin(), kept.end()}; }
};

// ---- The program around your classes. ----
struct Console : Sink {
    void write(const string& line) override { cout << "> " << line << "\n"; }
};

struct CountFormat : LineFormat {
    int calls = 0;
    string format(const string&, const string& text) override { return "#" + to_string(++calls) + " " + text; }
};

int main() {
    int q;
    cin >> q;
    map<string, Logger> loggers;
    map<string, shared_ptr<Sink>> sinks;
    map<string, shared_ptr<RollingFile>> files;
    map<string, shared_ptr<LineFormat>> formats;
    sinks["console"] = make_shared<Console>();
    formats["plain"] = make_shared<PlainFormat>();
    formats["short"] = make_shared<ShortFormat>();
    formats["count"] = make_shared<CountFormat>();
    while (q--) {
        string what, name, word, text;
        cin >> what >> name;
        if (what == "log") {
            cin >> word;
            getline(cin >> ws, text);
            int taken = loggers[name].log(word, text);
            cout << taken << "\n";
        } else if (what == "attach") {
            string target, least;
            cin >> target >> word >> least;
            loggers[name].attach(sinks[target], formats[word], least);
        } else if (what == "file") {
            int limit, keep;
            cin >> limit >> keep;
            sinks[name] = files[name] = make_shared<RollingFile>(limit, keep);
        } else {
            for (const auto& lines : files[name]->files()) {
                string row;
                for (const string& line : lines) row += (row.empty() ? "" : " | ") + line;
                cout << (row.empty() ? "-" : row) << "\n";
            }
        }
    }
}
