#include <bits/stdc++.h>
using namespace std;

struct Till {
    virtual ~Till() = default;
    virtual void charge(int table, long long rupees) = 0;
};

class Menu {
    map<string, long long> prices;

public:
    void setPrice(const string& dish, long long rupees) { prices[dish] = rupees; }
    bool remove(const string& dish) { return prices.erase(dish) > 0; }
    long long price(const string& dish) const {
        auto it = prices.find(dish);
        return it == prices.end() ? -1 : it->second;
    }
};

class Cashier : public Till {
    map<int, long long> dues;
    long long paid = 0;

public:
    void charge(int table, long long rupees) override { dues[table] += rupees; }
    long long due(int table) const {
        auto it = dues.find(table);
        return it == dues.end() ? 0 : it->second;
    }
    long long pay(int table) {
        long long rupees = due(table);
        dues.erase(table);
        paid += rupees;
        return rupees;
    }
    long long cash() const { return paid; }
};

class Kitchen {
    struct Waiting {
        int table;
        string dish;
        long long rupees;
    };

    shared_ptr<Menu> menu;
    shared_ptr<Till> till;
    size_t size;
    deque<Waiting> queue;

public:
    Kitchen(shared_ptr<Menu> menu, shared_ptr<Till> till, int size)
        : menu(move(menu)), till(move(till)), size(size) {}

    string order(int table, const string& dish) {
        long long rupees = menu->price(dish);
        if (rupees < 0) return "unknown";
        if (queue.size() >= size) return "full";
        queue.push_back({table, dish, rupees});
        return "ok";
    }
    string cookNext() {
        if (queue.empty()) return "-";
        Waiting w = queue.front();
        queue.pop_front();
        till->charge(w.table, w.rupees);
        return to_string(w.table) + " " + w.dish;
    }
    int cancel(int table) {
        size_t before = queue.size();
        queue.erase(remove_if(queue.begin(), queue.end(), [&](const Waiting& w) { return w.table == table; }), queue.end());
        return before - queue.size();
    }
    int waiting() const { return queue.size(); }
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
