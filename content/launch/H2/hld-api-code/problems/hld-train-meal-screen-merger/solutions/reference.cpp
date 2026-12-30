#include <bits/stdc++.h>
using namespace std;

// What a service answers. data is nullopt when the service failed.
struct Answer {
    int ms;
    optional<map<string, string>> data;
};

// given is the needed value, or nullopt.
using Call = function<Answer(const string& service, const vector<string>& names, const optional<string>& given)>;

struct Screen {
    vector<pair<string, optional<string>>> data;  // each field with its value, in the order of the screen
    map<string, string> why;
    bool partial;
    int ms;
};

// How a service ended: reason is empty when its data came, moment is when it was over.
struct Result {
    string reason;
    int moment;
    map<string, string> data;
};

pair<string, string> parts(const string& field) {
    size_t dot = field.find('.');
    return {field.substr(0, dot), field.substr(dot + 1)};
}

Screen screen(const vector<string>& fields, const map<string, string>& needs, int deadline, const Call& call) {
    map<string, set<string>> wanted;
    function<void(const string&)> want = [&](const string& field) {
        auto [service, name] = parts(field);
        bool known = wanted.count(service);
        wanted[service].insert(name);
        if (!known && needs.count(service)) want(needs.at(service));
    };
    for (const string& field : fields) want(field);

    map<string, Result> results;
    function<const Result&(const string&)> result = [&](const string& service) -> const Result& {
        if (results.count(service)) return results[service];
        int start = 0;
        optional<string> given;
        if (needs.count(service)) {
            auto [giver, name] = parts(needs.at(service));
            const Result& before = result(giver);
            if (!before.reason.empty() || before.moment == deadline) return results[service] = {"skipped", 0, {}};
            start = before.moment;
            given = before.data.at(name);
        }
        const set<string>& names = wanted[service];
        auto [ms, data] = call(service, vector<string>(names.begin(), names.end()), given);
        if (start + ms > deadline) return results[service] = {"late", deadline, {}};
        if (!data) return results[service] = {"failed", start + ms, {}};
        return results[service] = {"", start + ms, *data};
    };

    Screen out{{}, {}, false, 0};
    for (const string& field : fields) {
        auto [service, name] = parts(field);
        const Result& r = result(service);
        out.data.push_back({field, r.reason.empty() ? optional<string>(r.data.at(name)) : nullopt});
        if (!r.reason.empty()) out.why[field] = r.reason;
    }
    out.partial = !out.why.empty();
    for (auto& [service, r] : results) out.ms = max(out.ms, r.moment);
    return out;
}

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

// ---- The program around your function. ----
int main() {
    string line;
    getline(cin, line);
    for (int q = stoi(line); q > 0; q--) {
        getline(cin, line);
        Json ask = Json::read(line);
        vector<string> fields;
        for (const Json& field : ask.list("fields")) fields.push_back(field.text());
        map<string, string> needs;
        for (const string& service : ask.get("needs").names) needs[service] = ask.get("needs").text(service);
        vector<string> notes;
        Screen shown = screen(fields, needs, ask.num("deadline"), [&](const string& service, const vector<string>& names, const optional<string>& given) {
            vector<string> sorted = names;
            sort(sorted.begin(), sorted.end());
            string note;
            for (const string& name : sorted) note += (note.empty() ? "" : ",") + name;
            notes.push_back(service + "(" + note + (given ? "<-" + *given : "") + ")");
            const Json& fake = ask.get("services").get(service);
            Answer answer{(int)fake.num("ms"), nullopt};
            if (fake.get("data").isNull()) return answer;
            answer.data.emplace();
            for (const string& name : names) {
                const Json& value = fake.get("data").get(name);  // a word or a whole number: both are handed on as text
                (*answer.data)[name] = value.kind == 's' ? value.text() : to_string(value.num());
            }
            return answer;
        });
        sort(notes.begin(), notes.end());
        cout << "calls";
        for (const string& note : notes) cout << " " << note;
        cout << "\n" << shown.ms << (shown.partial ? " partial\n" : " whole\n");
        for (auto& [field, value] : shown.data) {
            cout << field << " " << value.value_or("null");
            if (shown.why.count(field)) cout << " " << shown.why[field];
            cout << "\n";
        }
    }
}
