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
    string format(const string& level, const string& text) override { return ""; } // TODO
};

class ShortFormat : public LineFormat {
public:
    string format(const string& level, const string& text) override { return ""; }
};

class Logger {
public:
    void attach(shared_ptr<Sink> sink, shared_ptr<LineFormat> format, const string& least) {}
    int log(const string& level, const string& text) { return 0; }
};

class RollingFile : public Sink {
public:
    RollingFile(int limit, int keep) {}
    void write(const string& line) override {}
    vector<vector<string>> files() const { return {}; }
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
