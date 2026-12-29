#include <bits/stdc++.h>
using namespace std;

struct Till {
    virtual ~Till() = default;
    virtual void charge(int table, long long rupees) = 0;
};

struct Waiting {
    int table;
    string dish;
    long long rupees;
};

struct Shared {
    inline static map<string, long long> prices;
    inline static vector<Waiting> waiting;
    inline static map<int, long long> dues;
    inline static long long cash = 0;
};

class Menu {
public:
    // TODO: give every object its own data, and let Shared go
    void setPrice(const string& dish, long long rupees) { Shared::prices[dish] = rupees; }
    bool remove(const string& dish) { return Shared::prices.erase(dish) > 0; }
    long long price(const string& dish) const {
        return Shared::prices.count(dish) ? Shared::prices[dish] : -1;
    }
};

class Cashier : public Till {
public:
    void charge(int table, long long rupees) override { Shared::dues[table] += rupees; }
    long long due(int table) const { return Shared::dues[table]; }
    long long pay(int table) {
        long long rupees = Shared::dues[table];
        Shared::dues[table] = 0;
        Shared::cash += rupees;
        return rupees;
    }

    long long cash() const { return Shared::cash; }
};

class Kitchen {
    int size;
public:
    Kitchen(shared_ptr<Menu> menu, shared_ptr<Till> till, int size) : size(size) {}
    string order(int table, const string& dish) {
        if (!Shared::prices.count(dish)) return "unknown";
        if ((int)Shared::waiting.size() >= size) return "full";
        Shared::waiting.push_back({table, dish, Shared::prices[dish]});
        return "ok";
    }

    string cookNext() {
        if (Shared::waiting.empty()) return "-";
        Waiting w = Shared::waiting.front();
        Shared::waiting.erase(Shared::waiting.begin());
        Shared::dues[w.table] += w.rupees;
        return to_string(w.table) + " " + w.dish;
    }

    int cancel(int table) {
        vector<Waiting> rest;
        for (const Waiting& w : Shared::waiting)
            if (w.table != table) rest.push_back(w);
        int dropped = Shared::waiting.size() - rest.size();
        Shared::waiting = rest;
        return dropped;
    }

    int waiting() const { return Shared::waiting.size(); }
};

// ---- The program around your classes. ----
struct Diary : Till {
    string name;
    explicit Diary(const string& name) : name(name) {}
    void charge(int table, long long rupees) override { cout << name << ": " << table << " " << rupees << "\n"; }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Menu>> menus;
    map<string, shared_ptr<Till>> tills;
    map<string, shared_ptr<Cashier>> cashiers;
    map<string, shared_ptr<Kitchen>> kitchens;
    while (q--) {
        string kind, name, a, b;
        int n;
        cin >> kind >> name;
        if (kind == "menu") menus[name] = make_shared<Menu>();
        else if (kind == "cashier") tills[name] = cashiers[name] = make_shared<Cashier>();
        else if (kind == "diary") tills[name] = make_shared<Diary>(name);
        else if (kind == "kitchen") { cin >> a >> b >> n; kitchens[name] = make_shared<Kitchen>(menus[a], tills[b], n); }
        else if (kind == "price") { cin >> a >> n; menus[name]->setPrice(a, n); }
        else if (kind == "remove") { cin >> a; cout << (menus[name]->remove(a) ? "ok" : "unknown") << "\n"; }
        else if (kind == "ask") { cin >> a; cout << menus[name]->price(a) << "\n"; }
        else if (kind == "order") { cin >> n >> a; cout << kitchens[name]->order(n, a) << "\n"; }
        else if (kind == "cook") { a = kitchens[name]->cookNext(); cout << a << "\n"; }
        else if (kind == "cancel") { cin >> n; cout << kitchens[name]->cancel(n) << "\n"; }
        else if (kind == "waiting") cout << kitchens[name]->waiting() << "\n";
        else if (kind == "due") { cin >> n; cout << cashiers[name]->due(n) << "\n"; }
        else if (kind == "pay") { cin >> n; cout << cashiers[name]->pay(n) << "\n"; }
        else cout << cashiers[name]->cash() << "\n";
    }
}
