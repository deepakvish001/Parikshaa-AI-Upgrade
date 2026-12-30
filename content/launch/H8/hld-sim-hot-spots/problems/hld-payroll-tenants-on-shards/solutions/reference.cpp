#include <bits/stdc++.h>
using namespace std;

struct Kind {
    long long blocks, minutes, price;
};

// What the service must carry. Every name is the one in the statement.
struct Need {
    long long grow_giant, grow_small, window_min, merge_min, giant_by, budget;
    vector<long long> firms;  // sizes in blocks; firm 0 is the giant
    vector<Kind> kinds;
};

struct Design {
    int kind;
    vector<vector<int>> shards;  // the firm numbers on each shard
};

struct Result {
    vector<long long> night, later;  // of every shard; later in hundredths of a block
    long long giant_min, cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The small firms, biggest first, each on the first shard with room for it. Each size divides the next, so it does not matter which shard a firm takes.
optional<vector<vector<int>>> pack(const vector<long long>& firms, vector<long long> free, int pieces) {
    vector<vector<int>> shards(free.size());
    for (int i = 0; i < pieces; i++) shards[i].push_back(0);
    for (long long size = 16; size >= 1; size /= 2) {
        for (size_t firm = 1; firm < firms.size(); firm++) {
            if (firms[firm] != size) continue;
            auto room = find_if(free.begin(), free.end(), [&](long long blocks) { return blocks >= size; });
            if (room == free.end()) return nullopt;
            *room -= size;
            shards[room - free.begin()].push_back(firm);
        }
    }
    shards.erase(remove(shards.begin(), shards.end(), vector<int>{}), shards.end());
    return shards;
}

// The kind and the firms of every shard, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    for (size_t k = 0; k < need.kinds.size(); k++) {
        auto [blocks, minutes, price] = need.kinds[k];
        long long most = min(60LL, need.budget / price), tonight = need.window_min / minutes;
        // Free blocks for small firms, counted as they are today, on a shard without the giant.
        long long plain = min(tonight, 100 * blocks / need.grow_small);
        for (long long pieces = 1; pieces <= most; pieces++) {
            long long piece = (need.firms[0] + pieces - 1) / pieces;
            long long merge = pieces > 1 ? pieces * need.merge_min : 0;
            if (piece * minutes + merge > need.giant_by) continue;
            long long later = 100 * blocks - piece * need.grow_giant;
            if (piece > tonight || later < 0) continue;
            vector<long long> free(most, plain);
            fill_n(free.begin(), pieces, min(tonight - piece, later / need.grow_small));
            if (auto shards = pack(need.firms, free, pieces)) return Design{(int)k, *shards};
        }
    }
    return nullopt;
}

// ---- The simulator. The judge runs your design in the same one. ----
bool holds(const vector<int>& shard, int firm) {
    return find(shard.begin(), shard.end(), firm) != shard.end();
}

// The pay night and the blocks after a year on every shard, and when the giant's payslips are ready.
Result simulate(const Need& need, const Design& d) {
    auto [blocks, minutes, price] = need.kinds[d.kind];
    long long pieces = 0;
    for (const vector<int>& shard : d.shards) pieces += holds(shard, 0);
    long long piece = (need.firms[0] + pieces - 1) / pieces;  // rounded up
    Result m;
    for (const vector<int>& shard : d.shards) {
        long long small = 0, big = 0;
        for (int firm : shard) (firm == 0 ? big : small) += firm == 0 ? piece : need.firms[firm];
        m.night.push_back((small + big) * minutes);
        m.later.push_back(small * need.grow_small + big * need.grow_giant);
    }
    m.giant_min = piece * minutes + (pieces > 1 ? pieces * need.merge_min : 0);
    m.cost = d.shards.size() * price;
    return m;
}

// Is this a placement at all: a kind, 1 to 60 lists, the giant somewhere, and every other firm exactly once?
bool placed(const Need& need, const Design& d) {
    int kinds = need.kinds.size(), firms = need.firms.size();
    if (d.kind < 0 || d.kind >= kinds || d.shards.empty() || d.shards.size() > 60) return false;
    vector<int> times(firms);
    for (const vector<int>& shard : d.shards) {
        if (set<int>(shard.begin(), shard.end()).size() != shard.size()) return false;
        for (int firm : shard) {
            if (firm < 0 || firm >= firms) return false;
            times[firm]++;
        }
    }
    return times[0] >= 1 && all_of(times.begin() + 1, times.end(), [](int n) { return n == 1; });
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (!placed(need, d)) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"night", *max_element(m.night.begin(), m.night.end()) <= need.window_min},
        {"giant", m.giant_min <= need.giant_by},
        {"room", *max_element(m.later.begin(), m.later.end()) <= 100 * need.kinds[d.kind].blocks},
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
    Need n{j.num("grow_giant"), j.num("grow_small"), j.num("window_min"), j.num("merge_min"), j.num("giant_by"), j.num("budget"), {}, {}};
    for (const Json& size : j.list("firms")) n.firms.push_back(size.num());
    for (const Json& row : j.list("kinds")) n.kinds.push_back({row.at(0).num(), row.at(1).num(), row.at(2).num()});
    return n;
}

string words(const vector<int>& shard) {
    string out;
    for (int firm : shard) out += (out.empty() ? "" : ", ") + to_string(firm);
    return "[" + out + "]";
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
        string shards, out;
        for (const vector<int>& shard : d->shards) shards += (shards.empty() ? "" : ", ") + words(shard);
        cout << "{\"kind\": " << d->kind << ", \"shards\": [" << shards << "]}\n";
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
