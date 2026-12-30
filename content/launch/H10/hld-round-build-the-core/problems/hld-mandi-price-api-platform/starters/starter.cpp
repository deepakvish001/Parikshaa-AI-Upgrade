#include <bits/stdc++.h>
using namespace std;

struct Plan {
    long long fee, free, price, rate;
};

struct Line {
    string key;
    long long amount;
};

struct Bill {
    long long total;
    vector<Line> lines;
};

const int MONTH = 2592000;

class Platform {
    map<string, Plan> plans;
    int grace;

public:
    Platform(const map<string, Plan>& plans, int grace) : plans(plans), grace(grace) {}

    void open(const string& account, const string& plan) {
        // TODO
    }

    void change(int now, const string& account, const string& plan) {
    }

    string makeKey(int now, const string& account) {
        return "k1";
    }

    optional<string> replace(int now, const string& key) {
        return nullopt;
    }

    string call(int now, const string& key, const string& request, long long units) {
        return "bad key";
    }

    Bill bill(const string& account, int month) {
        return {0, {}};
    }
};

// ---- The program around your class: it plays the customers, who repeat calls when an answer is lost. ----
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

int main() {
    int q;
    string line;
    cin >> q >> ws;
    getline(cin, line);
    Json first = Json::read(line);
    map<string, Plan> plans;
    const Json& all = first.get("plans");
    for (const string& name : all.names) {
        const Json& p = all.get(name);
        plans[name] = {p.num("fee"), p.num("free"), p.num("price"), p.num("rate")};
    }

    Platform platform(plans, (int)first.num("grace"));
    for (int i = 1; i < q; i++) {
        string kind, account, plan, key, request;
        int now;
        long long units;
        cin >> kind;
        if (kind == "open") {
            cin >> account >> plan;
            platform.open(account, plan);
        } else if (kind == "change") {
            cin >> now >> account >> plan;
            platform.change(now, account, plan);
        } else if (kind == "make_key") {
            cin >> now >> account;
            cout << platform.makeKey(now, account) << "\n";
        } else if (kind == "replace") {
            cin >> now >> key;
            cout << platform.replace(now, key).value_or("no key") << "\n";
        } else if (kind == "call") {
            cin >> now >> key >> request >> units;
            cout << request << " " << platform.call(now, key, request, units) << "\n";
        } else {
            int month;
            cin >> account >> month;
            Bill bill = platform.bill(account, month);
            cout << account << " total " << bill.total;
            for (auto& [name, amount] : bill.lines) cout << " " << name << "=" << amount;
            cout << "\n";
        }
    }
}
