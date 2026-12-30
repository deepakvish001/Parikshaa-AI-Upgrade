#include <bits/stdc++.h>
using namespace std;

// So many days are of this kind; wanted has the servers for each of the 24 hours.
struct Kind {
    long long days;
    vector<long long> wanted;
};

// The season and the prices. Every name is the one in the statement.
struct Need {
    vector<Kind> kinds;
    long long open, close, full_price, market_price, hour_price, full_deposit, market_deposit, spare, cash, budget;
};

struct Design {
    long long full, market;
};

struct Result {
    long long extra = 0, deposit = 0, cost = 0;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The contracts to sign, or nullopt when no design holds every need.
optional<Design> mix(const Need& need) {
    // for k running servers: the extra server-hours of the season
    vector<long long> inside(601), outside(601);
    long long peak_in = 0, peak_out = 0, all_days = 0;
    for (const Kind& kind : need.kinds) {
        all_days += kind.days;
        for (int h = 0; h < 24; h++) {
            bool market = need.open <= h && h < need.close;
            long long servers = kind.wanted[h];
            for (int k = 0; k < servers; k++) (market ? inside : outside)[k] += kind.days * (servers - k);
            long long& peak = market ? peak_in : peak_out;
            peak = max(peak, servers);
        }
    }
    optional<Design> best;
    long long price = LLONG_MAX;
    for (long long full = max(0LL, peak_out - need.spare); full <= 300; full++) {
        for (long long market = max(0LL, peak_in - need.spare - full); market <= 300; market++) {
            if (full * need.full_deposit + market * need.market_deposit > need.cash) break;
            long long cost = all_days * (full * need.full_price + market * need.market_price);
            cost += (outside[full] + inside[full + market]) * need.hour_price;
            if (cost < price) price = cost, best = Design{full, market};
        }
    }
    if (price > need.budget) return nullopt;
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// The season with these contracts: the most extra servers in an hour, the deposit and the bill.
Result simulate(const Need& need, const Design& d) {
    Result m;
    long long hours = 0, all_days = 0;
    for (const Kind& kind : need.kinds) {
        all_days += kind.days;
        for (int h = 0; h < 24; h++) {
            long long running = d.full + (need.open <= h && h < need.close ? d.market : 0);
            long long extra = max(0LL, kind.wanted[h] - running);
            m.extra = max(m.extra, extra);
            hours += kind.days * extra;
        }
    }
    m.deposit = d.full * need.full_deposit + d.market * need.market_deposit;
    m.cost = all_days * (d.full * need.full_price + d.market * need.market_price) + hours * need.hour_price;
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.full < 0 || d.full > 300 || d.market < 0 || d.market > 300) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"never_short", m.extra <= need.spare},
        {"deposit", m.deposit <= need.cash},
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
    Need n{{}, j.num("open"), j.num("close"), j.num("full_price"), j.num("market_price"), j.num("hour_price"), j.num("full_deposit"), j.num("market_deposit"), j.num("spare"), j.num("cash"), j.num("budget")};
    for (const Json& row : j.list("kinds")) {
        Kind kind{row.at(0).num(), {}};
        for (const Json& servers : row.at(1).list()) kind.wanted.push_back(servers.num());
        n.kinds.push_back(kind);
    }
    return n;
}

int main() {
    string line;
    getline(cin, line);
    for (int t = stoi(line); t > 0; t--) {
        getline(cin, line);
        Need need = read(Json::read(line));
        optional<Design> d = mix(need);
        if (!d) {
            cout << "null\nno design\n";
            continue;
        }
        cout << "{\"full\": " << d->full << ", \"market\": " << d->market << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
