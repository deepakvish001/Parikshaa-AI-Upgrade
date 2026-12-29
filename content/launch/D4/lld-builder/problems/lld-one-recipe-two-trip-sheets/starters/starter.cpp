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
public:
    explicit TripDirector(const string& home) {} // TODO
    void plan(const vector<Stop>& stops, int backKm, TripBuilder& builder) const {}
};

class TextPlanBuilder : public TripBuilder {
public:
    void travel(const string& from, const string& to, int km) override {}
    void stay(const string& city, int nights) override {}
    void meal(const string& place) override {}
    vector<string> lines() const { return {}; }
};

class CostSheetBuilder : public TripBuilder {
public:
    CostSheetBuilder(long long perKm, long long perNight, long long perMeal) {}
    void travel(const string& from, const string& to, int km) override {}
    void stay(const string& city, int nights) override {}
    void meal(const string& place) override {}
    long long total() const { return 0; }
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
