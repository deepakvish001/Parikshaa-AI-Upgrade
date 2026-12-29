#include <bits/stdc++.h>
using namespace std;

struct Weather {
    virtual ~Weather() = default;
    virtual string report(const string& city) = 0;
};

struct Clock {
    virtual ~Clock() = default;
    virtual int now() const = 0;
};

class CachedWeather : public Weather {
    struct Entry {
        string city, answer;
        int fetchedAt;
    };

    shared_ptr<Weather> real;
    shared_ptr<Clock> clock;
    int maxAge;
    size_t maxSize;
    vector<Entry> kept;  // the city whose last call lies furthest back stands first

    vector<Entry>::iterator place(const string& city) {
        return find_if(kept.begin(), kept.end(), [&](const Entry& e) { return e.city == city; });
    }

    void makeRoom(int now) {
        size_t before = kept.size();
        kept.erase(remove_if(kept.begin(), kept.end(),
                             [&](const Entry& e) { return now - e.fetchedAt > maxAge; }),
                   kept.end());
        if (kept.size() == before) kept.erase(kept.begin());
    }

public:
    CachedWeather(shared_ptr<Weather> real, shared_ptr<Clock> clock, int maxAge, int maxSize)
        : real(move(real)), clock(move(clock)), maxAge(maxAge), maxSize(maxSize) {}

    string report(const string& city) override {
        int now = clock->now();
        auto old = place(city);
        bool had = old != kept.end();
        if (had) {
            rotate(old, old + 1, kept.end());
            if (now - kept.back().fetchedAt <= maxAge) return kept.back().answer;
        }
        string answer = real->report(city);
        if (answer == "down") return had ? kept.back().answer : answer;
        if (had) kept.pop_back();
        else if (kept.size() >= maxSize) makeRoom(now);
        kept.push_back({city, answer, now});
        return answer;
    }

    bool forget(const string& city) {
        auto old = place(city);
        if (old == kept.end()) return false;
        kept.erase(old);
        return true;
    }

    vector<string> cities() const {
        vector<string> names;
        for (const Entry& e : kept) names.push_back(e.city);
        return names;
    }
};

// ---- The program around your classes. ----
struct Minutes : Clock {
    int minute = 0;
    int now() const override { return minute; }
};

struct Station : Weather {
    bool works = true;
    map<string, int> degrees;
    vector<string> log;
    string report(const string& city) override {
        log.push_back(city);
        return works ? city + ":" + to_string(degrees[city]) : "down";
    }
};

string join(const vector<string>& words) {
    string line;
    for (const string& w : words) line += (line.empty() ? "" : " ") + w;
    return line.empty() ? "-" : line;
}

int main() {
    int q;
    cin >> q;
    auto minutes = make_shared<Minutes>();
    auto station = make_shared<Station>();
    map<string, shared_ptr<CachedWeather>> caches;
    while (q--) {
        string cmd, a, b;
        int n, m;
        cin >> cmd;
        if (cmd == "cache") { cin >> a >> n >> m; caches[a] = make_shared<CachedWeather>(station, minutes, n, m); }
        else if (cmd == "ask") { cin >> a >> b; cout << caches[a]->report(b) << "\n"; }
        else if (cmd == "forget") { cin >> a >> b; cout << (caches[a]->forget(b) ? "yes" : "no") << "\n"; }
        else if (cmd == "cities") { cin >> a; cout << join(caches[a]->cities()) << "\n"; }
        else if (cmd == "temp") { cin >> a >> n; station->degrees[a] = n; }
        else if (cmd == "tick") { cin >> n; minutes->minute += n; }
        else if (cmd == "log") { cout << join(station->log) << "\n"; station->log.clear(); }
        else station->works = cmd == "up";
    }
}
