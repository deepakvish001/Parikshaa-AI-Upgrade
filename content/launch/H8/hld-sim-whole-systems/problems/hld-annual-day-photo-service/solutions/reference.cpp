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

// What the service must carry. Every name is the one in the statement.
struct Need {
    long long copies_hour, wait_hours, cdn_percent, origin_gb, fast_percent;
    long long resizer_price, hot_price, cold_price, cdn_price, fetch_price, budget;
    vector<long long> uploads, views;
    vector<pair<long long, long long>> table;  // rows of store_kb, view_kb
};

struct Design {
    long long resizers, sizes, hot_days, cdn_days;
};

struct Result {
    long long most_waiting = 0, fast_views, views;
    Frac origin_gb, cost;
};

// Both are written out below your function.
Result simulate(const Need& need, const Design& design);
vector<pair<string, bool>> report(const Need& need, const Design& design);

// The design to rent, or nullopt when no design holds every need.
optional<Design> plan(const Need& need) {
    auto keeps_up = [&](long long resizers, int sizes) {
        long long speed = resizers * need.copies_hour, waiting = 0;
        for (long long photos : need.uploads) {
            waiting = max(0LL, waiting + photos * sizes - speed);
            if (waiting > need.wait_hours * speed) return false;
        }
        return true;
    };
    int days = need.views.size();
    long long photos = accumulate(need.uploads.begin(), need.uploads.end(), 0LL);
    long long all_views = 1000 * accumulate(need.views.begin(), need.views.end(), 0LL);
    optional<Design> best;
    long long price = LLONG_MAX;  // paise, times a million
    for (int sizes = 1; sizes <= 4; sizes++) {
        if (!keeps_up(300, sizes)) continue;
        long long low = 1, high = 300;
        while (low < high) {
            long long mid = (low + high) / 2;
            if (keeps_up(mid, sizes)) high = mid;
            else low = mid + 1;
        }
        auto [store_kb, view_kb] = need.table[sizes - 1];
        for (int cdn = 0; cdn <= days; cdn++) {
            vector<long long> rest;  // the views of each day that go to the store
            for (int d = 0; d < days; d++) rest.push_back(need.views[d] * 10 * (d < cdn ? 100 - need.cdn_percent : 100));
            if (*max_element(rest.begin(), rest.end()) * view_kb > need.origin_gb * 1'000'000) continue;
            long long by_cdn = all_views - accumulate(rest.begin(), rest.end(), 0LL);
            for (int hot = 0; hot <= days; hot++) {
                long long cold = accumulate(rest.begin() + hot, rest.end(), 0LL);
                if ((all_views - cold) * 100 < need.fast_percent * all_views) continue;
                long long cost = low * need.resizer_price * 1'000'000;
                cost += photos * store_kb * (hot * need.hot_price + (days - hot) * need.cold_price);
                cost += by_cdn * view_kb * need.cdn_price + cold * view_kb * need.fetch_price;
                if (cost < price) price = cost, best = Design{low, sizes, hot, cdn};
            }
        }
    }
    if (price > need.budget * 1'000'000) return nullopt;
    return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
// The queue hour by hour, then the views day by day. Whole KB inside, exact GB and paise outside.
Result simulate(const Need& need, const Design& design) {
    long long days = need.views.size(), hot = min(design.hot_days, days), cdn = min(design.cdn_days, days);
    auto [store_kb, view_kb] = need.table[design.sizes - 1];
    long long speed = design.resizers * need.copies_hour, waiting = 0, all_photos = 0;
    Result m;
    for (long long photos : need.uploads) {
        waiting = max(0LL, waiting + photos * design.sizes - speed);
        m.most_waiting = max(m.most_waiting, waiting);
        all_photos += photos;
    }
    long long by_cdn = 0, by_hot = 0, by_cold = 0, most_origin = 0;  // views
    for (int d = 0; d < days; d++) {
        long long edge = d < cdn ? need.views[d] * 10 * need.cdn_percent : 0, rest = need.views[d] * 1000 - edge;
        by_cdn += edge;
        (d < hot ? by_hot : by_cold) += rest;
        most_origin = max(most_origin, rest);
    }
    long long kb_days = all_photos * store_kb * (hot * need.hot_price + (days - hot) * need.cold_price);
    long long traffic = by_cdn * view_kb * need.cdn_price + by_cold * view_kb * need.fetch_price;
    m.origin_gb = Frac(most_origin * view_kb, 1'000'000);
    m.fast_views = by_cdn + by_hot;
    m.views = by_cdn + by_hot + by_cold;
    m.cost = Frac(design.resizers * need.resizer_price) + Frac(kb_days + traffic, 1'000'000);
    return m;
}

// Each need with true when this design holds it.
vector<pair<string, bool>> report(const Need& need, const Design& d) {
    auto inside = [](long long x, long long low, long long high) { return low <= x && x <= high; };
    bool is_design = inside(d.resizers, 1, 300) && inside(d.sizes, 1, 4) && inside(d.hot_days, 0, 14) && inside(d.cdn_days, 0, 14);
    if (!is_design) return {{"design", false}};
    Result m = simulate(need, d);
    return {
        {"queue", m.most_waiting <= need.wait_hours * d.resizers * need.copies_hour},
        {"origin", m.origin_gb <= Frac(need.origin_gb)},
        {"fast", m.fast_views * 100 >= need.fast_percent * m.views},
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
    Need n{j.num("copies_hour"), j.num("wait_hours"), j.num("cdn_percent"), j.num("origin_gb"), j.num("fast_percent"),
           j.num("resizer_price"), j.num("hot_price"), j.num("cold_price"), j.num("cdn_price"), j.num("fetch_price"), j.num("budget"), {}, {}, {}};
    for (const Json& x : j.list("uploads")) n.uploads.push_back(x.num());
    for (const Json& x : j.list("views")) n.views.push_back(x.num());
    for (const Json& row : j.list("table")) n.table.push_back({row.at(0).num(), row.at(1).num()});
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
        cout << "{\"resizers\": " << d->resizers << ", \"sizes\": " << d->sizes
             << ", \"hot_days\": " << d->hot_days << ", \"cdn_days\": " << d->cdn_days << "}" << "\n";
        string out;
        for (auto& [name, ok] : report(need, *d)) out += (out.empty() ? "" : " ") + name + (ok ? ":ok" : ":fail");
        cout << out << "\n";
    }
}
