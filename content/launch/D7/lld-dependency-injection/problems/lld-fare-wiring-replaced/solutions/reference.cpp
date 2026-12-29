#include <bits/stdc++.h>
using namespace std;

struct Fare {
    virtual ~Fare() = default;
    virtual int of(int km) const = 0;
};

struct Parts {
    virtual ~Parts() = default;
    virtual shared_ptr<Fare> get(const string& name) = 0;
};

using Maker = function<shared_ptr<Fare>(Parts&)>;
using Wrapper = function<shared_ptr<Fare>(shared_ptr<Fare>)>;

class OneBuild : public Parts {
    const map<string, Maker>& makers;
    const map<string, vector<Wrapper>>& wrappers;
    map<string, shared_ptr<Fare>> made;

public:
    OneBuild(const map<string, Maker>& makers, const map<string, vector<Wrapper>>& wrappers)
        : makers(makers), wrappers(wrappers) {}
    shared_ptr<Fare> get(const string& name) override {
        if (!made.count(name)) {
            auto fare = makers.at(name)(*this);
            auto it = wrappers.find(name);
            if (it != wrappers.end())
                for (const auto& wrapper : it->second) fare = wrapper(fare);
            made[name] = fare;
        }
        return made[name];
    }
};

class Wiring {
    map<string, Maker> makers;
    map<string, vector<Wrapper>> wrappers;

public:
    void provide(const string& name, Maker maker) { makers[name] = move(maker); }
    void wrap(const string& name, Wrapper wrapper) { wrappers[name].push_back(move(wrapper)); }
    Wiring replace(const string& name, Maker maker) const {
        Wiring copy = *this;
        copy.makers[name] = move(maker);
        copy.wrappers.erase(name);
        return copy;
    }
    shared_ptr<Fare> build(const string& name) const { return OneBuild(makers, wrappers).get(name); }
};

// ---- The program around your classes. ----
int made = 0;

struct Rule : Fare {
    function<int(int)> rule;
    explicit Rule(function<int(int)> rule) : rule(move(rule)) {}
    int of(int km) const override { return rule(km); }
};

shared_ptr<Fare> fareOf(function<int(int)> rule) { return make_shared<Rule>(move(rule)); }

int main() {
    int q, n;
    cin >> q;
    map<string, Wiring> wirings;
    wirings["main"];
    while (q--) {
        string command, w, copyName, part;
        cin >> command >> w;
        if (command == "fake") cin >> copyName;
        cin >> part >> n;
        Wiring& wiring = wirings[w];
        if (command == "rate") {
            wiring.provide(part, [n](Parts&) { made++; return fareOf([n](int km) { return n * km; }); });
        } else if (command == "sum") {
            vector<string> needs(n);
            for (auto& need : needs) cin >> need;
            wiring.provide(part, [needs](Parts& parts) {
                made++;
                vector<shared_ptr<Fare>> fares;
                for (const auto& need : needs) fares.push_back(parts.get(need));
                return fareOf([fares](int km) {
                    int sum = 0;
                    for (const auto& fare : fares) sum += fare->of(km);
                    return sum;
                });
            });
        } else if (command == "plus") {
            wiring.wrap(part, [n](shared_ptr<Fare> fare) { return fareOf([fare, n](int km) { return fare->of(km) + n; }); });
        } else if (command == "cap") {
            wiring.wrap(part, [n](shared_ptr<Fare> fare) { return fareOf([fare, n](int km) { return min(n, fare->of(km)); }); });
        } else if (command == "fake") {
            Wiring copy = wiring.replace(part, [n](Parts&) { made++; return fareOf([n](int) { return n; }); });
            wirings[copyName] = copy;
        } else {
            made = 0;
            auto fare = wiring.build(part);
            cout << (fare ? to_string(fare->of(n)) : "nothing") << " " << made << "\n";
        }
    }
}
