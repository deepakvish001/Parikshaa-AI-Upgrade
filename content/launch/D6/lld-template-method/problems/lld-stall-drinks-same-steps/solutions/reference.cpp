#include <bits/stdc++.h>
using namespace std;

class Drink {
public:
    virtual ~Drink() = default;
    vector<string> prepare(int cups) {
        vector<string> steps;
        if (cups == 0) return steps;
        steps.push_back("boil-" + to_string(cups));
        steps.push_back(brew(cups));
        steps.push_back("pour-" + to_string(cups));
        steps.push_back(finish(cups));
        return steps;
    }

protected:
    virtual string brew(int cups) = 0;
    virtual string finish(int cups) = 0;
};

class Tea : public Drink {
protected:
    string brew(int cups) override { return "leaves-" + to_string(2 * cups); }
    string finish(int cups) override { return "milk-" + to_string(cups); }
};

class Coffee : public Drink {
protected:
    string brew(int cups) override { return "powder-" + to_string(cups); }
    string finish(int cups) override { return "sugar-" + to_string(3 * cups); }
};

// ---- The program around your classes. ----
class Sharbat : public Drink {
    int calls = 0;

protected:
    string brew(int) override { return "crush-" + to_string(++calls); }
    string finish(int) override { return "ice-" + to_string(++calls); }
};

int main() {
    map<string, shared_ptr<Drink>> drinks;
    drinks["tea"] = make_shared<Tea>();
    drinks["coffee"] = make_shared<Coffee>();
    drinks["sharbat"] = make_shared<Sharbat>();
    int q, cups;
    string kind;
    cin >> q;
    while (q--) {
        cin >> kind >> cups;
        vector<string> steps = drinks[kind]->prepare(cups);
        if (steps.empty()) cout << "-";
        for (size_t i = 0; i < steps.size(); i++) cout << (i ? " " : "") << steps[i];
        cout << "\n";
    }
}
