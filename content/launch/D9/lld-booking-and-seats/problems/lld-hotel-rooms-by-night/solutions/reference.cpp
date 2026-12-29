#include <bits/stdc++.h>
using namespace std;

struct Tariff {
    virtual ~Tariff() = default;
    virtual long long nightPrice(long long base, int day) const = 0;
};

class RoomType {
    int rooms;
    map<int, int> taken;

public:
    const long long base;
    RoomType(int rooms, long long base) : rooms(rooms), base(base) {}
    int free(int day) const {
        auto it = taken.find(day);
        return it == taken.end() ? rooms : rooms - it->second;
    }
    void take(int day, int change) { taken[day] += change; }
};

class Booking {
    shared_ptr<RoomType> type;
    map<int, long long> nights;

public:
    explicit Booking(shared_ptr<RoomType> type) : type(move(type)) {}
    bool fits(int arrive, int leave) const {
        for (int day = arrive; day < leave; day++) {
            if (!nights.count(day) && type->free(day) == 0) return false;
        }
        return true;
    }
    void moveTo(int arrive, int leave, const Tariff& tariff) {
        map<int, long long> old;
        swap(old, nights);
        for (const auto& night : old) type->take(night.first, -1);
        for (int day = arrive; day < leave; day++) {
            type->take(day, 1);
            nights[day] = old.count(day) ? old[day] : tariff.nightPrice(type->base, day);
        }
    }
    vector<long long> prices() const {
        vector<long long> all;
        for (const auto& night : nights) all.push_back(night.second);
        return all;
    }
};

class Hotel {
    shared_ptr<Tariff> tariff;
    map<string, shared_ptr<RoomType>> types;
    map<int, Booking> bookings;
    int last = 0;

public:
    explicit Hotel(shared_ptr<Tariff> tariff) : tariff(move(tariff)) {}
    bool addType(const string& type, int rooms, long long base) {
        return types.emplace(type, make_shared<RoomType>(rooms, base)).second;
    }
    void setTariff(shared_ptr<Tariff> next) { tariff = move(next); }
    int free(const string& type, int arrive, int leave) const {
        auto it = types.find(type);
        if (it == types.end()) return 0;
        int least = it->second->free(arrive);
        for (int day = arrive; day < leave; day++) least = min(least, it->second->free(day));
        return least;
    }
    int book(const string& type, int arrive, int leave) {
        if (free(type, arrive, leave) == 0) return 0;
        bookings.emplace(++last, Booking(types[type]));
        change(last, arrive, leave);
        return last;
    }
    bool change(int number, int arrive, int leave) {
        auto it = bookings.find(number);
        if (it == bookings.end() || !it->second.fits(arrive, leave)) return false;
        it->second.moveTo(arrive, leave, *tariff);
        return true;
    }
    bool cancel(int number) {
        auto it = bookings.find(number);
        if (it == bookings.end()) return false;
        it->second.moveTo(0, 0, *tariff);
        bookings.erase(it);
        return true;
    }
    vector<long long> prices(int number) const {
        auto it = bookings.find(number);
        return it == bookings.end() ? vector<long long>() : it->second.prices();
    }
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
