#include <bits/stdc++.h>
using namespace std;

struct Tariff {
    virtual ~Tariff() = default;
    virtual long long nightPrice(long long base, int day) const = 0;
};

class Hotel {
public:
    explicit Hotel(shared_ptr<Tariff> tariff) {} // TODO
    bool addType(const string& type, int rooms, long long base) { return false; }
    void setTariff(shared_ptr<Tariff> tariff) {}
    int free(const string& type, int arrive, int leave) const { return 0; }
    int book(const string& type, int arrive, int leave) { return 0; }
    bool change(int number, int arrive, int leave) { return false; }
    bool cancel(int number) { return false; }
    vector<long long> prices(int number) const { return {}; }
};

// ---- The program around your classes. ----
struct Plain : Tariff {
    long long nightPrice(long long base, int) const override { return base; }
};

class Season : public Tariff {
    int first, last, percent;

public:
    Season(int first, int last, int percent) : first(first), last(last), percent(percent) {}
    long long nightPrice(long long base, int day) const override {
        return base + (first <= day && day <= last ? base * percent / 100 : 0);
    }
};

int main() {
    int q;
    cin >> q;
    Hotel hotel(make_shared<Plain>());
    auto word = [](bool ok) { return ok ? "yes" : "no"; };
    while (q--) {
        string name, type;
        int a, b, c;
        cin >> name;
        if (name == "plain") hotel.setTariff(make_shared<Plain>());
        else if (name == "season") { cin >> a >> b >> c; hotel.setTariff(make_shared<Season>(a, b, c)); }
        else if (name == "type") { cin >> type >> a >> b; cout << word(hotel.addType(type, a, b)) << "\n"; }
        else if (name == "free") { cin >> type >> a >> b; cout << hotel.free(type, a, b) << "\n"; }
        else if (name == "book") { cin >> type >> a >> b; cout << hotel.book(type, a, b) << "\n"; }
        else if (name == "change") { cin >> a >> b >> c; cout << word(hotel.change(a, b, c)) << "\n"; }
        else if (name == "cancel") { cin >> a; cout << word(hotel.cancel(a)) << "\n"; }
        else {
            cin >> a;
            vector<long long> prices = hotel.prices(a);
            for (size_t i = 0; i < prices.size(); i++) cout << (i ? " " : "") << prices[i];
            cout << (prices.empty() ? "-\n" : "\n");
        }
    }
}
