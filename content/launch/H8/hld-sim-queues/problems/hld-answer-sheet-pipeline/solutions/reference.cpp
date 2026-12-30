#include <bits/stdc++.h>
using namespace std;

// The day in the centre. Every name is the one in the statement.
struct Need {
    vector<long long> sheets;           // sheets that arrive in each slot
    vector<array<long long, 3>> rates;  // for each slot: scan, read, upload
    array<long long, 3> prices;         // scan, read, upload
    long long noon, room, move_price, budget;
};

struct Design {
    long long scan, read, upload, move;
};

struct Result {
    long long smallest = 0, fullest = 0, left = 0, cost = 0;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The staff of the day, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    const int slots = need.sheets.size();
    auto sum = [](const vector<long long>& v) { return accumulate(v.begin(), v.end(), 0LL); };
    const long long total = sum(need.sheets);
    // what stage 0, 1 or 2 hands on in each slot; sheets of the same slot count only for the scanners
    auto stage = [&](const vector<long long>& comes, long long people, long long later, int which) {
        vector<long long> out;
        long long pile = 0;
        for (int t = 0; t < slots; t++) {
            if (which == 0) pile += comes[t];
            out.push_back(min(pile, (t < need.noon ? people : later) * need.rates[t][which]));
            pile -= out[t];
            if (which != 0) pile += comes[t];
        }
        return out;
    };
    auto holds = [&](const vector<long long>& scanned, const vector<long long>& read, long long upload, long long move) {
        vector<long long> out = stage(read, upload, upload + move, 2);
        long long disk = 0;
        for (int t = 0; t < slots; t++) {
            disk += scanned[t] - out[t];
            if (disk > need.room) return false;
        }
        return sum(out) == total;
    };

    optional<Design> best;
    long long price = need.budget + 1;
    for (long long scan = 1; scan <= 15; scan++) {
        vector<long long> scanned = stage(need.sheets, scan, scan, 0);
        if (sum(scanned) < total) continue;
        for (long long reader = 1; reader <= 15; reader++) {
            for (long long move = -14; move < reader; move++) {
                long long fixed = scan * need.prices[0] + reader * need.prices[1] + abs(move) * need.move_price;
                long long low = max(1LL, 1 - move);
                long long high = min(15LL, (price - 1 - fixed) / need.prices[2]);  // more uploaders would not be cheaper than the best
                if (low > high) continue;
                vector<long long> read = stage(scanned, reader, reader - move, 1);
                if (sum(read) < total || !holds(scanned, read, high, move)) continue;
                while (low < high) {
                    long long middle = (low + high) / 2;
                    if (holds(scanned, read, middle, move)) high = middle;
                    else low = middle + 1;
                }
                best = Design{scan, reader, low, move};
                price = fixed + low * need.prices[2];
            }
        }
    }
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// One day in the centre: the smallest team, the fullest disk, the sheets left in the evening, the price.
Result simulate(const Need& need, const Design& d) {
    Result m;
    long long paper = 0, scanned = 0, checked = 0;  // checked is the read pile
    for (int t = 0; t < (int)need.sheets.size(); t++) {
        long long moved = t >= need.noon ? d.move : 0;
        auto [scan_rate, read_rate, upload_rate] = need.rates[t];
        paper += need.sheets[t];
        checked -= min(checked, max(0LL, d.upload + moved) * upload_rate);
        long long done = min(scanned, max(0LL, d.read - moved) * read_rate);
        scanned -= done;
        checked += done;
        done = min(paper, d.scan * scan_rate);
        paper -= done;
        scanned += done;
        m.fullest = max(m.fullest, scanned + checked);
    }
    m.smallest = min(d.read - d.move, d.upload + d.move);
    m.left = paper + scanned + checked;
    m.cost = d.scan * need.prices[0] + d.read * need.prices[1] + d.upload * need.prices[2] + abs(d.move) * need.move_price;
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.scan < 1 || d.scan > 15 || d.read < 1 || d.read > 15 || d.upload < 1 || d.upload > 15 || d.move < -14 || d.move > 14) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"staff", m.smallest >= 1},
        {"disk", m.fullest <= need.room},
        {"evening", m.left == 0},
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

array<long long, 3> three(const Json& row) { return {row.at(0).num(), row.at(1).num(), row.at(2).num()}; }

Need read(const Json& j) {
    Need n{{}, {}, three(j.get("prices")), j.num("noon"), j.num("room"), j.num("move_price"), j.num("budget")};
    for (const Json& sheets : j.list("sheets")) n.sheets.push_back(sheets.num());
    for (const Json& row : j.list("rates")) n.rates.push_back(three(row));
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
        cout << "{\"scan\": " << d->scan << ", \"read\": " << d->read << ", \"upload\": " << d->upload << ", \"move\": " << d->move << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
