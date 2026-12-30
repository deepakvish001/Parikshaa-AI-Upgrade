#include <bits/stdc++.h>
using namespace std;

// An exact fraction: Frac(1, 3) + x <= y. Nothing is rounded; top and bottom have room for 38 digits.
struct Frac {
    __int128 top, bottom;

    Frac(__int128 t = 0, __int128 b = 1) : top(t), bottom(b) {
        __int128 x = t < 0 ? -t : t, y = b < 0 ? -b : b;
        while (y != 0) { __int128 r = x % y; x = y; y = r; }
        if (b < 0) x = -x;
        top /= x;
        bottom /= x;
    }

    Frac operator+(const Frac& o) const { return Frac(top * o.bottom + o.top * bottom, bottom * o.bottom); }
    Frac operator-(const Frac& o) const { return Frac(top * o.bottom - o.top * bottom, bottom * o.bottom); }
    Frac operator*(const Frac& o) const { return Frac(Frac(top, o.bottom).top * Frac(o.top, bottom).top, Frac(top, o.bottom).bottom * Frac(o.top, bottom).bottom); }
    Frac operator/(const Frac& o) const { return *this * Frac(o.bottom, o.top); }
    bool operator<(const Frac& o) const { return top * o.bottom < o.top * bottom; }
    bool operator<=(const Frac& o) const { return !(o < *this); }
    bool operator>(const Frac& o) const { return o < *this; }
    bool operator>=(const Frac& o) const { return !(*this < o); }
    bool operator==(const Frac& o) const { return top == o.top && bottom == o.bottom; }
    /** The next whole number up, or this one. */
    long long up() const { return (long long)(top / bottom + (top > 0 && top % bottom != 0 ? 1 : 0)); }
};

// What the counter must carry. Every name is the one in the statement.
struct Need {
    long long votes, servers, write_ms, read_ms, max_age_ms, max_loss, part_price, reader_price, budget;
};

struct Design {
    long long parts, readers, hold_ms, refresh_ms;
};

struct Result {
    Frac busy_ms, lost;
    long long age_ms, cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// At most 700 ms of work a second on a part? Whole numbers only: both sides are multiplied out.
bool fits(const Need& need, long long parts, long long hold, long long refresh) {
    long long sums = hold > 0 ? need.servers * 1000 : need.votes, each = max(1LL, hold);
    long long writing = sums * need.write_ms * refresh;
    long long reading = 1000 * need.read_ms * parts * each;
    return writing + reading <= 700 * parts * each * refresh;
}

// The design to use, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    // The longest hold a crash allows, rounded down to a step of 100.
    long long longest = min(5000LL, need.max_loss * 1000 * need.servers / need.votes / 100 * 100);
    for (long long readers = 1; readers <= 20; readers++) {
        for (long long parts = 1; parts <= 100; parts++) {
            if (parts * need.part_price + readers * need.reader_price > need.budget) break;
            long long left = need.max_age_ms - (parts + readers - 1) / readers * need.read_ms;
            for (long long hold = 0; hold <= longest; hold += 100) {
                long long refresh = min(10000LL, (left - hold) / 100 * 100);  // all that the age still allows
                if (refresh < 100) break;
                if (fits(need, parts, hold, refresh)) return Design{parts, readers, hold, refresh};
            }
        }
    }
    return nullopt;
}

// ---- The simulator. The judge runs your design in the same one. ----
// What the parts, the screen and a crash look like in the final minute, in exact numbers.
Result simulate(const Need& need, const Design& d) {
    Frac writes = d.hold_ms > 0 ? Frac(need.servers * 1000, d.hold_ms) : Frac(need.votes);
    Frac write_busy = writes / Frac(d.parts) * Frac(need.write_ms);
    Frac read_busy = Frac(1000, d.refresh_ms) * Frac(need.read_ms);
    long long round_ms = (d.parts + d.readers - 1) / d.readers * need.read_ms;  // the longest list of parts, rounded up
    return {
        write_busy + read_busy,
        Frac(need.votes * d.hold_ms, 1000 * need.servers),
        d.hold_ms + d.refresh_ms + round_ms,
        d.parts * need.part_price + d.readers * need.reader_price,
    };
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    bool inside = 1 <= d.parts && d.parts <= 100 && 1 <= d.readers && d.readers <= 20 && 0 <= d.hold_ms && d.hold_ms <= 5000 && 100 <= d.refresh_ms && d.refresh_ms <= 10000;
    if (!inside || d.hold_ms % 100 != 0 || d.refresh_ms % 100 != 0) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"busy", m.busy_ms <= Frac(700)},
        {"age", m.age_ms <= need.max_age_ms},
        {"loss", m.lost <= Frac(need.max_loss)},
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
    return Need{j.num("votes"), j.num("servers"), j.num("write_ms"), j.num("read_ms"), j.num("max_age_ms"), j.num("max_loss"), j.num("part_price"), j.num("reader_price"), j.num("budget")};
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
        cout << "{\"parts\": " << d->parts << ", \"readers\": " << d->readers << ", \"hold_ms\": " << d->hold_ms << ", \"refresh_ms\": " << d->refresh_ms << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
