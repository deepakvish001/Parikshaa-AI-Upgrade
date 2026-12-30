#include <bits/stdc++.h>
using namespace std;

// What one measure saw of one server.
struct Row {
    bool up;
    long long requests, errors;
};

struct Fleet {
    // Puts "new" or "old" on a server; false if the install failed.
    virtual bool install(const string& server, const string& version) = 0;

    // One row for each server, in the order of `names`.
    virtual vector<Row> measure(const vector<string>& names) = 0;
};

string rollBack(Fleet& fleet, const vector<string>& tried) {
    for (auto server = tried.rbegin(); server != tried.rend(); ++server) fleet.install(*server, "old");
    return "rolled back";
}

bool gateOpen(const vector<Row>& rows, long long r, long long e, long long extra, long long least) {
    long long requests = 0, errors = 0;
    for (const Row& row : rows) {
        if (!row.up) return false;
        requests += row.requests;
        errors += row.errors;
    }
    return requests >= least && errors * r * 100 <= (e * 100 + extra * r) * requests;
}

string release(Fleet& fleet, const vector<string>& servers, int size, long long extra, long long least) {
    long long r = 0, e = 0;
    for (const Row& row : fleet.measure(servers)) {
        r += row.requests;
        e += row.errors;
    }
    vector<string> tried;
    for (const string& server : servers) {
        tried.push_back(server);
        if (!fleet.install(server, "new")) return rollBack(fleet, tried);
        bool batchEnds = tried.size() % size == 0 || tried.size() == servers.size();
        if (batchEnds && !gateOpen(fleet.measure(tried), r, e, extra, least)) return rollBack(fleet, tried);
    }
    return "released";
}

// ---- The program around your function. ----
// One line of JSON: need.num("reads"), need.text("name"), need.list("pages"), and page.at(0).num() inside a list.
struct Json {
    char kind = 'n';  // n null, b yes or no, i number, s text, l list, m record
    long long number = 0;
    string words;
    vector<Json> items;
    vector<string> names;

    static Json read(const string& line) {
        size_t i = 0;
        return value(line, i);
    }

    bool isNull() const { return kind == 'n'; }
    bool isText() const { return kind == 's'; }
    long long num() const { return number; }
    const string& text() const { return words; }
    bool yes() const { return number != 0; }
    const vector<Json>& list() const { return items; }
    const Json& at(size_t i) const { return items.at(i); }
    bool has(const string& name) const { return std::find(names.begin(), names.end(), name) != names.end(); }
    const Json& get(const string& name) const { return items.at(std::find(names.begin(), names.end(), name) - names.begin()); }
    long long num(const string& name) const { return get(name).num(); }
    const string& text(const string& name) const { return get(name).text(); }
    const vector<Json>& list(const string& name) const { return get(name).list(); }

private:
    static bool skip(const string& s, size_t& i, char c) {
        while (i < s.size() && s[i] == ' ') i++;
        if (i < s.size() && s[i] == c) { i++; return true; }
        return false;
    }

    static string word(const string& s, size_t& i) {
        string out;
        while (s[i] != '"') {
            if (s[i] == '\\') i++;
            out += s[i++];
        }
        i++;
        return out;
    }

    static Json value(const string& s, size_t& i) {
        Json v;
        if (skip(s, i, '{')) {
            v.kind = 'm';
            while (!skip(s, i, '}')) {
                skip(s, i, ',');
                skip(s, i, '"');
                v.names.push_back(word(s, i));
                skip(s, i, ':');
                v.items.push_back(value(s, i));
            }
        } else if (skip(s, i, '[')) {
            v.kind = 'l';
            while (!skip(s, i, ']')) {
                skip(s, i, ',');
                v.items.push_back(value(s, i));
            }
        } else if (skip(s, i, '"')) {
            v.kind = 's';
            v.words = word(s, i);
        } else {
            size_t from = i;
            while (i < s.size() && string(",]} ").find(s[i]) == string::npos) i++;
            string t = s.substr(from, i - from);
            if (t == "true" || t == "false") {
                v.kind = 'b';
                v.number = t == "true";
            } else if (t != "null") {
                v.kind = 'i';
                v.number = stoll(t);
            }
        }
        return v;
    }
};

struct TestFleet : Fleet {
    const Json& given;
    string log;
    size_t calls = 0;

    TestFleet(const Json& given) : given(given) {}

    bool install(const string& server, const string& version) override {
        bool old = version == "old", works = true;
        for (const Json& number : given.list("fails"))
            if (!old && number.num() == stoi(server.substr(1))) works = false;
        log += (old ? "-" : works ? "+" : "!") + server + " ";
        return works;
    }

    vector<Row> measure(const vector<string>& names) override {
        log += "?" + to_string(names.size()) + " ";
        const vector<Json>& runs = given.list("runs");
        const Json& run = runs[min(calls++, runs.size() - 1)];
        vector<Row> rows;
        for (const string& name : names) {
            const Json& row = run.at(stoi(name.substr(1)) - 1);
            rows.push_back({row.at(0).num() == 1, row.at(1).num(), row.at(2).num()});
        }
        return rows;
    }
};

int main() {
    string line;
    getline(cin, line);
    for (int q = stoi(line); q > 0; q--) {
        getline(cin, line);
        Json given = Json::read(line);
        TestFleet fleet(given);
        vector<string> servers;
        for (int k = 1; k <= given.num("servers"); k++) servers.push_back("s" + to_string(k));
        string result = release(fleet, servers, (int)given.num("size"), given.num("extra"), given.num("least"));
        cout << fleet.log << "= " << result << "\n";
    }
}
