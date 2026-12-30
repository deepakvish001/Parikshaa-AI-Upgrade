#include <bits/stdc++.h>
using namespace std;

// What the sale must reach. Every name is the one in the statement.
struct Need {
    long long seats, crowd, goal, late_max, by, form_min, quit_every, per_door, per_slot, door_price, slot_price, budget;
    pair<long long, long long> down;  // a, b
};

struct Design {
    long long doors, hold, slots;
};

struct Result {
    long long sold = 0, late = 0, cost = 0;
};

// These are written out below your function.
bool bankDown(const Need& need, long long minute);
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The design to rent, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    auto up = [](long long a, long long b) { return (a + b - 1) / b; };
    long long minutes = 0;  // in which somebody can pay
    for (long long m = need.form_min; m < need.by; m++) minutes += !bankDown(need, m);
    long long entries = need.goal + (need.goal - 1) / (need.quit_every - 1);  // so many must come in for goal payers
    if (minutes == 0 || entries > need.crowd) return nullopt;
    long long fewest_doors = up(entries, (need.by - need.form_min) * need.per_door);
    long long fewest_slots = up(need.goal, minutes * need.per_slot);
    for (long long doors = fewest_doors; doors <= 40; doors++) {
        for (long long slots = fewest_slots; slots <= 40; slots++) {
            if (doors * need.door_price + slots * need.slot_price > need.budget) break;
            for (long long hold = need.form_min + 1; hold <= 20; hold++) {
                Design design{doors, hold, slots};
                auto held = report(need, design);
                if (all_of(held.begin(), held.end(), [](auto& one) { return one.second; })) return design;
            }
        }
    }
    return nullopt;
}

// ---- The simulator. The judge runs your design in the same one. ----
bool bankDown(const Need& need, long long minute) {
    auto [a, b] = need.down;
    return a <= minute && minute < a + b;
}

// The sale minute by minute. A group is all the people let in during one minute.
Result simulate(const Need& need, const Design& d) {
    long long waiting = need.crowd, free = need.seats, entered = 0;
    vector<long long> payers(need.by), quitters(need.by);  // of each group, those who still hold a seat
    Result m;
    for (long long minute = 0; minute < need.by; minute++) {
        long long old = minute - d.hold;
        if (old >= 0) {  // 1. holds end
            free += payers[old] + quitters[old];
            m.late += payers[old];
            payers[old] = quitters[old] = 0;
        }
        long long group = min({d.doors * need.per_door, waiting, free});  // 2. doors
        waiting -= group;
        free -= group;
        quitters[minute] = (entered + group) / need.quit_every - entered / need.quit_every;
        payers[minute] = group - quitters[minute];
        entered += group;
        long long can_pay = bankDown(need, minute) ? 0 : d.slots * need.per_slot;
        for (long long g = max(0LL, old + 1); g <= minute - need.form_min; g++) {  // 3. and 4. the line, oldest group first
            long long paid = min(can_pay, payers[g]);
            payers[g] -= paid;
            can_pay -= paid;
            m.sold += paid;
        }
    }
    m.cost = d.doors * need.door_price + d.slots * need.slot_price;
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.doors < 1 || d.doors > 40 || d.hold < 1 || d.hold > 20 || d.slots < 1 || d.slots > 40) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"sold", m.sold >= need.goal},
        {"late", m.late <= need.late_max},
        {"cost", m.cost <= need.budget},
    };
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

Need read(const Json& j) {
    return {j.num("seats"), j.num("crowd"), j.num("goal"), j.num("late_max"), j.num("by"), j.num("form_min"), j.num("quit_every"),
            j.num("per_door"), j.num("per_slot"), j.num("door_price"), j.num("slot_price"), j.num("budget"),
            {j.get("down").at(0).num(), j.get("down").at(1).num()}};
}

int main() {
    string line;
    getline(cin, line);
    for (int t = stoi(line); t > 0; t--) {
        getline(cin, line);
        Need need = read(Json::read(line));
        optional<Design> d = plan(need);
        if (!d) {
            cout << "null\nno design\n";
            continue;
        }
        cout << "{\"doors\": " << d->doors << ", \"hold\": " << d->hold << ", \"slots\": " << d->slots << "}" << "\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
