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

class Steady : public Effect {
public:
    Steady(long long begin, long long end, long long level) {} // TODO
    long long begin() const override { return 0; }
    long long end() const override { return 0; }
    long long levelAt(long long second) const override { return 0; }
    void raise(long long by) override {}
    unique_ptr<Effect> piece(long long from, long long to) const override { return nullptr; }
};

class Fade : public Effect {
public:
    Fade(long long begin, long long end, long long level, long long step) {}
    long long begin() const override { return 0; }
    long long end() const override { return 0; }
    long long levelAt(long long second) const override { return 0; }
    void raise(long long by) override {}
    unique_ptr<Effect> piece(long long from, long long to) const override { return nullptr; }
};

class Timeline {
public:
    bool addClip(const string& name, long long length) { return false; }
    bool addEffect(const string& clip, const Effect& effect) { return false; }
    bool split(const string& name, long long at, const string& second) { return false; }
    bool boost(const string& name, long long by) { return false; }
    bool remove(const string& name) { return false; }
    long long levelAt(long long second) const { return 0; }
    vector<string> clips() const { return {}; }
    vector<string> effects(const string& name) const { return {}; }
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
