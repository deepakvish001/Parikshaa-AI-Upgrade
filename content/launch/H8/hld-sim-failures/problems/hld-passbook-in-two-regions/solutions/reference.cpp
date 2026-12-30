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

struct Disaster {
    string kind;  // "region", "garbled" or "link"
    long long minutes, loss_min, back_min;
};

// What the passbook must survive. Every name is the one in the statement.
struct Need {
    long long servers, start_min, load_min, replay, send_min, own_ms, trip_ms, limit_ms;
    long long server_price, ship_price, snap_price, sync_price, budget;
    vector<Disaster> disasters;
};

struct Design {
    long long standby, sync, ship_min, snap_h;
};

struct Result {
    vector<long long> loss;  // of each disaster, in minutes
    vector<Frac> back;
    long long entry_ms;
    Frac cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The second region, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    optional<Design> best;
    Frac lowest;
    for (long long sync = 0; sync <= 1; sync++) {
        for (long long standby = 0; standby <= 12; standby++) {
            long long ship = 60, snap = 48;  // as rarely as the disasters allow
            for (const Disaster& d : need.disasters) {
                if (d.kind == "garbled") snap = min(snap, (d.loss_min - d.minutes) / 60);
                if (d.kind != "region") continue;
                long long rest = d.back_min - d.minutes - max(0LL, need.servers - standby) * need.start_min;
                if (!sync) ship = min(ship, d.loss_min - need.send_min);
                if (standby == 0) snap = min(snap, (rest - need.load_min) * need.replay / 60);
                else if (!sync) ship = min(ship, rest * need.replay);
            }
            if (ship < 1 || snap < 1) continue;
            Design design{standby, sync, ship, snap};
            auto held = report(need, design);
            if (!held[0].second || !held[1].second || !held[2].second) continue;  // loss, back and entry
            Frac cost = simulate(need, design).cost;
            if (!best || cost < lowest) lowest = cost, best = design;
        }
    }
    if (best && lowest > Frac(need.budget)) return nullopt;
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// What each disaster of the list does to the passbook with this design, in minutes.
Result simulate(const Need& need, const Design& design) {
    long long gap = 60 * design.snap_h;
    Result m;
    for (const Disaster& d : need.disasters) {
        if (d.kind == "region") {
            long long missing = max(0LL, need.servers - design.standby);
            Frac down = d.minutes + missing * need.start_min;
            if (design.standby == 0) down = down + Frac(need.load_min) + Frac(gap, need.replay);
            else if (!design.sync) down = down + Frac(design.ship_min, need.replay);
            m.loss.push_back(design.sync ? 0 : design.ship_min + need.send_min);
            m.back.push_back(down);
        } else if (d.kind == "garbled") {
            m.loss.push_back(gap + d.minutes);
            m.back.push_back(Frac(d.minutes + need.load_min));
        } else {  // the link between the regions is cut
            m.loss.push_back(0);
            m.back.push_back(Frac(design.sync ? d.minutes : 0));
        }
    }
    m.entry_ms = need.own_ms + (design.sync ? need.trip_ms : 0);
    m.cost = Frac(design.standby * need.server_price) + Frac(24 * need.snap_price, design.snap_h);
    m.cost = m.cost + (design.sync ? Frac(need.sync_price) : Frac(1440 * need.ship_price, design.ship_min));
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    if (d.standby < 0 || d.standby > 12 || d.sync < 0 || d.sync > 1 || d.ship_min < 1 || d.ship_min > 60 || d.snap_h < 1 || d.snap_h > 48) return {{"design", false}};
    Result m = simulate(need, d);
    bool loss = true, back = true;
    for (size_t i = 0; i < need.disasters.size(); i++) {
        loss = loss && m.loss[i] <= need.disasters[i].loss_min;
        back = back && m.back[i] <= Frac(need.disasters[i].back_min);
    }
    return {{"loss", loss}, {"back", back}, {"entry", m.entry_ms <= need.limit_ms}, {"cost", m.cost <= Frac(need.budget)}};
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
    Need n{j.num("servers"), j.num("start_min"), j.num("load_min"), j.num("replay"), j.num("send_min"), j.num("own_ms"), j.num("trip_ms"), j.num("limit_ms"),
           j.num("server_price"), j.num("ship_price"), j.num("snap_price"), j.num("sync_price"), j.num("budget"), {}};
    for (const Json& d : j.list("disasters")) n.disasters.push_back({d.text("kind"), d.num("minutes"), d.num("loss_min"), d.num("back_min")});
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
        cout << "{\"standby\": " << d->standby << ", \"sync\": " << d->sync << ", \"ship_min\": " << d->ship_min << ", \"snap_h\": " << d->snap_h << "}\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
