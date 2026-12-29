#include <bits/stdc++.h>
using namespace std;

struct Drink {
    virtual ~Drink() = default;
    virtual string name() const = 0;
    virtual map<string, int> needs() const = 0;
};

struct Watcher {
    virtual ~Watcher() = default;
    virtual void low(const string& ingredient, int left) = 0;
};

class BaseDrink : public Drink {
public:
    BaseDrink(const string& name, const map<string, int>& needs) {} // TODO
    string name() const override { return ""; }
    map<string, int> needs() const override { return {}; }
};

class WithExtra : public Drink {
public:
    WithExtra(shared_ptr<Drink> drink, const string& ingredient, int amount) {}
    string name() const override { return ""; }
    map<string, int> needs() const override { return {}; }
};

class CoffeeMachine {
public:
    CoffeeMachine(int capacity, int lowLevel, shared_ptr<Watcher> watcher) {}
    void addDrink(shared_ptr<Drink> drink) {}
    vector<string> menu() const { return {}; }
    int refill(const string& ingredient, int amount) { return 0; }
    int left(const string& ingredient) const { return 0; }
    vector<string> missing(const string& name) const { return {}; }
    int cups(const string& name) const { return 0; }
    string make(const string& name) { return ""; }
};

// ---- The program around your classes. ----
class DoubleDrink : public Drink {
    shared_ptr<Drink> drink;

public:
    explicit DoubleDrink(shared_ptr<Drink> drink) : drink(move(drink)) {}
    string name() const override { return "double-" + drink->name(); }
    map<string, int> needs() const override {
        map<string, int> all = drink->needs();
        for (auto& entry : all) entry.second *= 2;
        return all;
    }
};

struct Printer : Watcher {
    CoffeeMachine* machine = nullptr;
    string making;
    void low(const string& ingredient, int left) override {
        cout << "low " << ingredient << " " << left << " cups " << machine->cups(making) << "\n";
    }
};

void show(const vector<string>& words) {
    if (words.empty()) cout << "-";
    for (size_t i = 0; i < words.size(); i++) cout << (i ? " " : "") << words[i];
    cout << "\n";
}

int main() {
    int q;
    cin >> q;
    map<string, int> recipe;
    map<string, shared_ptr<Drink>> drinks;
    shared_ptr<Printer> printer;
    unique_ptr<CoffeeMachine> machine;
    while (q--) {
        string name, s, t;
        int a, b;
        cin >> name;
        if (name == "new") {
            cin >> a >> b;
            drinks.clear();
            printer = make_shared<Printer>();
            machine = make_unique<CoffeeMachine>(a, b, printer);
            printer->machine = machine.get();
        }
        else if (name == "drink") {
            cin >> s >> a;
            recipe.clear();
            while (a--) { cin >> t >> b; recipe[t] = b; }
            machine->addDrink(drinks[s] = make_shared<BaseDrink>(s, recipe));
        }
        else if (name == "extra") {
            cin >> s >> t >> a;
            shared_ptr<Drink> drink = make_shared<WithExtra>(drinks[s], t, a);
            machine->addDrink(drinks[s + "-" + t] = drink);
        }
        else if (name == "double") {
            cin >> s;
            shared_ptr<Drink> drink = make_shared<DoubleDrink>(drinks[s]);
            machine->addDrink(drinks["double-" + s] = drink);
        }
        else if (name == "refill") { cin >> s >> a; cout << machine->refill(s, a) << "\n"; }
        else if (name == "left") { cin >> s; cout << machine->left(s) << "\n"; }
        else if (name == "menu") show(machine->menu());
        else if (name == "missing") { cin >> s; show(machine->missing(s)); }
        else if (name == "cups") { cin >> s; cout << machine->cups(s) << "\n"; }
        else {
            cin >> printer->making;
            string word = machine->make(printer->making);
            cout << word << "\n";
        }
    }
}
