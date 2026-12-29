#include <bits/stdc++.h>
using namespace std;

class Ticket {
    string trip;
    vector<string> passengers;

public:
    Ticket(string from, string to, int day, string seat, string meal, vector<string> passengers)
        : trip(from + " " + to + " day " + to_string(day) + " seat " + seat + " meal " + meal),
          passengers(move(passengers)) {}
    string show() const {
        string names;
        for (const auto& p : passengers) names += " " + p;
        return trip + " for" + (names.empty() ? " -" : names);
    }
};

class OptionStep {
    string from, to;
    int day;
    string seatKind = "sleeper", mealKind = "none";
    vector<string> passengers;

public:
    OptionStep(string from, string to, int day) : from(move(from)), to(move(to)), day(day) {}
    OptionStep seat(const string& kind) const {
        OptionStep next = *this;
        next.seatKind = kind;
        return next;
    }
    OptionStep meal(const string& kind) const {
        OptionStep next = *this;
        next.mealKind = kind;
        return next;
    }
    OptionStep passenger(const string& name) const {
        OptionStep next = *this;
        next.passengers.push_back(name);
        return next;
    }
    Ticket build() const { return Ticket(from, to, day, seatKind, mealKind, passengers); }
};

class DateStep {
    string from, to;

public:
    DateStep(string from, string to) : from(move(from)), to(move(to)) {}
    OptionStep onDay(int day) const { return OptionStep(from, to, day); }
};

class ToStep {
    string from;

public:
    explicit ToStep(string from) : from(move(from)) {}
    DateStep goTo(const string& city) const {
        if (city == from) throw invalid_argument("the trip must end in another city");
        return DateStep(from, city);
    }
};

class FromStep {
public:
    ToStep leaveFrom(const string& city) const { return ToStep(city); }
};

// ---- The program around your classes. ----
using Step = variant<FromStep, ToStep, DateStep, OptionStep>;

// The next step, or nothing when this step does not have the method.
optional<Step> nextStep(const Step& step, const string& name, const string& word) {
    if (auto s = get_if<FromStep>(&step); s && name == "leave") return Step(s->leaveFrom(word));
    if (auto s = get_if<ToStep>(&step); s && name == "go") return Step(s->goTo(word));
    if (auto s = get_if<DateStep>(&step); s && name == "day") return Step(s->onDay(stoi(word)));
    if (auto s = get_if<OptionStep>(&step)) {
        if (name == "seat") return Step(s->seat(word));
        if (name == "meal") return Step(s->meal(word));
        if (name == "passenger") return Step(s->passenger(word));
    }
    return nullopt;
}

int main() {
    int q;
    cin >> q;
    map<string, Step> steps;
    while (q--) {
        string name, s, t, word;
        cin >> name >> s;
        if (name == "start") steps[s] = FromStep();
        else if (name == "ticket") {
            auto o = get_if<OptionStep>(&steps[s]);
            cout << (o ? o->build().show() : "not-now") << "\n";
        } else {
            cin >> t >> word;
            try {
                optional<Step> made = nextStep(steps[s], name, word);
                if (made) steps.insert_or_assign(t, *made);
                else cout << "not-now\n";
            } catch (const invalid_argument&) {
                cout << "refused\n";
            }
        }
    }
}
