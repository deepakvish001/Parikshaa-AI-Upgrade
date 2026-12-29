#include <bits/stdc++.h>
using namespace std;

struct Effect {
    virtual ~Effect() = default;
    virtual long long begin() const = 0;
    virtual long long end() const = 0;
    virtual long long levelAt(long long second) const = 0;
    virtual void raise(long long by) = 0;
    virtual unique_ptr<Effect> piece(long long from, long long to) const = 0;
};

class Fade : public Effect {
    long long first, last, level, step;

public:
    Fade(long long begin, long long end, long long level, long long step)
        : first(begin), last(end), level(level), step(step) {}
    long long begin() const override { return first; }
    long long end() const override { return last; }
    long long levelAt(long long second) const override {
        return second < first || second >= last ? 0 : level + step * (second - first);
    }
    void raise(long long by) override { level += by; }
    unique_ptr<Effect> piece(long long from, long long to) const override {
        long long b = max(first, from), e = min(last, to);
        if (b >= e) return nullptr;
        return make_unique<Fade>(b - from, e - from, levelAt(b), step);
    }
};

class Steady : public Fade {
public:
    Steady(long long begin, long long end, long long level) : Fade(begin, end, level, 0) {}
};

struct Clip {
    string name;
    long long length;
    vector<unique_ptr<Effect>> effects;

    vector<unique_ptr<Effect>> pieces(long long from, long long to) const {
        vector<unique_ptr<Effect>> parts;
        for (const auto& e : effects)
            if (auto part = e->piece(from, to)) parts.push_back(move(part));
        return parts;
    }
    Clip cut(long long at, const string& second) {
        Clip rest{second, length - at, pieces(at, length)};
        effects = pieces(0, at);
        length = at;
        return rest;
    }
};

class Timeline {
    vector<Clip> row;

    int find(const string& name) const {
        for (size_t i = 0; i < row.size(); i++)
            if (row[i].name == name) return i;
        return -1;
    }

public:
    bool addClip(const string& name, long long length) {
        if (find(name) >= 0) return false;
        row.push_back(Clip{name, length, {}});
        return true;
    }
    bool addEffect(const string& clip, const Effect& effect) {
        int i = find(clip);
        if (i < 0 || effect.end() > row[i].length) return false;
        row[i].effects.push_back(effect.piece(0, row[i].length));
        return true;
    }
    bool split(const string& name, long long at, const string& second) {
        int i = find(name);
        if (i < 0 || at <= 0 || at >= row[i].length || find(second) >= 0) return false;
        Clip rest = row[i].cut(at, second);
        row.insert(row.begin() + i + 1, move(rest));
        return true;
    }
    bool boost(const string& name, long long by) {
        int i = find(name);
        if (i < 0) return false;
        for (auto& e : row[i].effects) e->raise(by);
        return true;
    }
    bool remove(const string& name) {
        int i = find(name);
        if (i < 0) return false;
        row.erase(row.begin() + i);
        return true;
    }
    long long levelAt(long long second) const {
        for (const Clip& c : row) {
            if (second < c.length) {
                long long sum = 0;
                for (const auto& e : c.effects) sum += e->levelAt(second);
                return sum;
            }
            second -= c.length;
        }
        return 0;
    }
    vector<string> clips() const {
        vector<string> texts;
        long long start = 0;
        for (const Clip& c : row) {
            texts.push_back(c.name + ":" + to_string(start) + "-" + to_string(start + c.length));
            start += c.length;
        }
        return texts;
    }
    vector<string> effects(const string& name) const {
        vector<string> texts;
        int i = find(name);
        if (i >= 0)
            for (const auto& e : row[i].effects) texts.push_back(to_string(e->begin()) + "-" + to_string(e->end()));
        return texts;
    }
};

// ---- The program around your classes. ----
class Blink : public Effect {
    long long first, last, level, origin;

public:
    Blink(long long begin, long long end, long long level, long long origin)
        : first(begin), last(end), level(level), origin(origin) {}
    long long begin() const override { return first; }
    long long end() const override { return last; }
    long long levelAt(long long second) const override {
        return second >= first && second < last && (second - origin) % 2 == 0 ? level : 0;
    }
    void raise(long long by) override { level += by; }
    unique_ptr<Effect> piece(long long from, long long to) const override {
        long long b = max(first, from), e = min(last, to);
        if (b >= e) return nullptr;
        return make_unique<Blink>(b - from, e - from, level, origin - from);
    }
};

int main() {
    int q;
    cin >> q;
    map<string, Timeline> films;
    map<string, unique_ptr<Effect>> made;
    Timeline* film = &films["main"];
    while (q--) {
        string name, w, v;
        long long a, b, c, d;
        cin >> name;
        if (name == "level") { cin >> a; cout << film->levelAt(a) << "\n"; continue; }
        if (name != "clips") cin >> w;
        if (name == "open") { film = &films[w]; continue; }
        if (name == "raise") { cin >> a; made[w]->raise(a); continue; }
        if (name == "steady") { cin >> a >> b >> c; made[w] = make_unique<Steady>(a, b, c); continue; }
        if (name == "fade") { cin >> a >> b >> c >> d; made[w] = make_unique<Fade>(a, b, c, d); continue; }
        if (name == "blink") { cin >> a >> b >> c; made[w] = make_unique<Blink>(a, b, c, a); continue; }
        if (name == "clips" || name == "effects") {
            string text;
            for (const string& x : name == "clips" ? film->clips() : film->effects(w)) text += (text.empty() ? "" : " ") + x;
            cout << (text.empty() ? "-" : text) << "\n";
            continue;
        }
        bool done;
        if (name == "clip") { cin >> a; done = film->addClip(w, a); }
        else if (name == "put") { cin >> v; done = film->addEffect(w, *made[v]); }
        else if (name == "split") { cin >> a >> v; done = film->split(w, a, v); }
        else if (name == "boost") { cin >> a; done = film->boost(w, a); }
        else done = film->remove(w);
        cout << (done ? "yes" : "no") << "\n";
    }
}
