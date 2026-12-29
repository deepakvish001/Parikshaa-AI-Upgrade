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
public:
    OptionStep seat(const string& kind) const { return *this; } // TODO
    OptionStep meal(const string& kind) const { return *this; }
    OptionStep passenger(const string& name) const { return *this; }
    Ticket build() const { return Ticket("", "", 0, "", "", {}); }
};

class DateStep {
public:
    OptionStep onDay(int day) const { return OptionStep(); }
};

class ToStep {
public:
    DateStep goTo(const string& city) const { return DateStep(); }
};

class FromStep {
public:
    ToStep leaveFrom(const string& city) const { return ToStep(); }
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
