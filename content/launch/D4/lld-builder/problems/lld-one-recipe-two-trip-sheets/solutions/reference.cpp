#include <bits/stdc++.h>
using namespace std;

struct Stop {
    string city;
    int km, nights;
};

struct TripBuilder {
    virtual ~TripBuilder() = default;
    virtual void travel(const string& from, const string& to, int km) = 0;
    virtual void stay(const string& city, int nights) = 0;
    virtual void meal(const string& place) = 0;
};

class TripDirector {
    static constexpr int LONG_RIDE = 300;
    string home;

    static void ride(const string& from, const string& to, int km, TripBuilder& builder) {
        builder.travel(from, to, km);
        if (km > LONG_RIDE) builder.meal("highway");
    }

public:
    explicit TripDirector(const string& home) : home(home) {}
    void plan(const vector<Stop>& stops, int backKm, TripBuilder& builder) const {
        if (stops.empty()) return;
        string here = home;
        for (const Stop& stop : stops) {
            ride(here, stop.city, stop.km, builder);
            if (stop.nights > 0) builder.stay(stop.city, stop.nights);
            else builder.meal(stop.city);
            here = stop.city;
        }
        ride(here, home, backKm, builder);
    }
};

class TextPlanBuilder : public TripBuilder {
    int day = 1;
    vector<string> done;

    void add(const string& what) { done.push_back("day " + to_string(day) + " " + what); }

public:
    void travel(const string& from, const string& to, int km) override {
        add("ride " + from + " " + to + " " + to_string(km));
    }
    void stay(const string& city, int nights) override {
        add("stay " + city + " " + to_string(nights));
        day += nights;
    }
    void meal(const string& place) override { add("meal " + place); }
    vector<string> lines() const { return done; }
};

class CostSheetBuilder : public TripBuilder {
    long long perKm, perNight, perMeal, sum = 0;

public:
    CostSheetBuilder(long long perKm, long long perNight, long long perMeal)
        : perKm(perKm), perNight(perNight), perMeal(perMeal) {}
    void travel(const string&, const string&, int km) override { sum += km * perKm; }
    void stay(const string&, int nights) override { sum += (nights >= 3 ? nights - 1 : nights) * perNight; }
    void meal(const string&) override { sum += perMeal; }
    long long total() const { return sum; }
};

// ---- The program around your classes. ----
struct CallNames : TripBuilder {
    vector<string> names;
    void travel(const string&, const string&, int) override { names.push_back("travel"); }
    void stay(const string&, int) override { names.push_back("stay"); }
    void meal(const string&) override { names.push_back("meal"); }
};

struct Both : TripBuilder {
    vector<TripBuilder*> all;
    Both(TripBuilder& first, TripBuilder& second) : all{&first, &second} {}
    void travel(const string& from, const string& to, int km) override { for (auto b : all) b->travel(from, to, km); }
    void stay(const string& city, int nights) override { for (auto b : all) b->stay(city, nights); }
    void meal(const string& place) override { for (auto b : all) b->meal(place); }
};

string show(const vector<string>& a, const string& between) {
    string s;
    for (const auto& x : a) s += (s.empty() ? "" : between) + x;
    return s.empty() ? "-" : s;
}

int main() {
    int q;
    cin >> q;
    TripDirector director("pune");
    vector<Stop> stops;
    while (q--) {
        string name, city;
        int back, km, nights;
        long long a, b, c;
        cin >> name;
        if (name == "home") { cin >> city; director = TripDirector(city); }
        else if (name == "stop") { cin >> city >> km >> nights; stops.push_back({city, km, nights}); }
        else if (name == "clear") stops.clear();
        else {
            cin >> back;
            TextPlanBuilder text;
            if (name == "calls") {
                CallNames calls;
                director.plan(stops, back, calls);
                cout << show(calls.names, " ");
            } else if (name == "cost" || name == "both") {
                cin >> a >> b >> c;
                CostSheetBuilder cost(a, b, c);
                Both both(text, cost);
                if (name == "cost") director.plan(stops, back, cost);
                else {
                    director.plan(stops, back, both);
                    cout << text.lines().size() << " ";
                }
                cout << cost.total();
            } else {
                director.plan(stops, back, text);
                if (name == "twice") {
                    vector<string> got = text.lines();
                    got.push_back("scribble");
                    director.plan(stops, back, text);
                }
                cout << show(text.lines(), "\n");
            }
            cout << "\n";
        }
    }
}
