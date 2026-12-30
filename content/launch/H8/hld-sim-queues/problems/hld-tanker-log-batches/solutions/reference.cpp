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

// The day and its limits. Every name is the one in the statement.
struct Need {
    vector<pair<long long, long long>> hours;  // rows of rate, count
    long long fixed_ms, log_us, limit_ms, max_lost, writer_price, write_price, budget;
};

struct Design {
    long long batch, wait_ms, writers;
};

struct Result {
    Frac delay, busy, cost;
    long long biggest = 0;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The writer of the logs, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    // delay and lost hold in every row; in whole numbers, because fractions are slow
    auto safe = [&](long long batch, long long wait) {
        for (auto [rate, count] : need.hours) {
            long long n = min(batch, rate * wait / 1000 + 1);
            long long close = n == batch ? (batch - 1) * 1000 : wait * rate;  // ms, times rate
            if (n > need.max_lost) return false;
            if (1000 * close + rate * (1000 * need.fixed_ms + n * need.log_us) > 1000 * rate * need.limit_ms) return false;
        }
        return true;
    };

    optional<Design> best;
    Frac price;
    for (long long batch = 1; batch <= 500; batch++) {
        if (!safe(batch, 0)) continue;
        long long low = 0, high = 5000;  // the longest wait that is safe
        while (low < high) {
            long long middle = (low + high + 1) / 2;
            if (safe(batch, middle)) low = middle;
            else high = middle - 1;
        }
        Design design{batch, low, 1};
        Frac alone = simulate(need, design).busy;  // how busy one writer would be
        design.writers = max(1LL, (alone / Frac(80, 100)).up());
        if (design.writers > 100) continue;
        Frac cost = simulate(need, design).cost;
        if (!best || cost < price) price = cost, best = design;
    }
    if (!best || price > Frac(need.budget)) return nullopt;
    // the shortest wait that fills the same batches: nobody gains from an open batch that no log joins
    long long wait = 0;
    for (auto [rate, count] : need.hours) {
        long long n = min(best->batch, rate * best->wait_ms / 1000 + 1);
        wait = max(wait, ((n - 1) * 1000 + rate - 1) / rate);
    }
    best->wait_ms = wait;
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// What the writer does in each row of the day with this design. The numbers are exact fractions.
Result simulate(const Need& need, const Design& design) {
    Result m;
    Frac writes;
    for (auto [rate, count] : need.hours) {
        long long n = min(design.batch, rate * design.wait_ms / 1000 + 1);
        Frac close = n == design.batch ? Frac((n - 1) * 1000, rate) : Frac(design.wait_ms);
        Frac write = Frac(need.fixed_ms) + Frac(n * need.log_us, 1000);
        m.delay = max(m.delay, close + write);
        m.busy = max(m.busy, Frac(rate, n) * write / Frac(1000 * design.writers));
        writes = writes + Frac(count * 3600 * rate, n);
        m.biggest = max(m.biggest, n);
    }
    m.cost = Frac(design.writers * need.writer_price) + writes * Frac(need.write_price, 1000000);
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.batch < 1 || d.batch > 500 || d.wait_ms < 0 || d.wait_ms > 5000 || d.writers < 1 || d.writers > 100) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"delay", m.delay <= Frac(need.limit_ms)},
        {"lost", m.biggest <= need.max_lost},
        {"busy", m.busy <= Frac(80, 100)},
        {"cost", m.cost <= Frac(need.budget)},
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
    Need n{{}, j.num("fixed_ms"), j.num("log_us"), j.num("limit_ms"), j.num("max_lost"), j.num("writer_price"), j.num("write_price"), j.num("budget")};
    for (const Json& row : j.list("hours")) n.hours.push_back({row.at(0).num(), row.at(1).num()});
    return n;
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
        cout << "{\"batch\": " << d->batch << ", \"wait_ms\": " << d->wait_ms << ", \"writers\": " << d->writers << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
