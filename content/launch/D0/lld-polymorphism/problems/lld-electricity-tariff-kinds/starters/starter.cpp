#include <bits/stdc++.h>
using namespace std;

struct Tariff {
    virtual ~Tariff() = default;
    virtual long long cost(long long day, long long night) const = 0;
};

class SlabTariff : public Tariff {
public:
    const long long limit, low, high;
    SlabTariff(long long limit, long long low, long long high) : limit(limit), low(low), high(high) {}
    long long cost(long long day, long long night) const override { return 0; } // TODO
};

class FlatTariff : public Tariff {
public:
    const long long fixed, rate;
    FlatTariff(long long fixed, long long rate) : fixed(fixed), rate(rate) {}
    long long cost(long long day, long long night) const override { return 0; }
};

class NightTariff : public Tariff {
public:
    const long long dayRate, nightRate;
    NightTariff(long long dayRate, long long nightRate) : dayRate(dayRate), nightRate(nightRate) {}
    long long cost(long long day, long long night) const override { return 0; }
};

class Meter {
    shared_ptr<Tariff> tariff;
    long long day = 0, night = 0;
public:
    explicit Meter(shared_ptr<Tariff> tariff) : tariff(tariff) {}
    void use(long long d, long long n) {
        day += d;
        night += n;
    }

    void switchTo(shared_ptr<Tariff> next) { tariff = next; } // older units must keep the older tariff
    long long due() const {
        long long units = day + night;
        if (auto t = dynamic_pointer_cast<SlabTariff>(tariff)) {
            if (units <= t->limit) return units * t->low;
            return t->limit * t->low + (units - t->limit) * t->high;
        }
        if (auto t = dynamic_pointer_cast<FlatTariff>(tariff)) return t->fixed + units * t->rate;
        if (auto t = dynamic_pointer_cast<NightTariff>(tariff)) return day * t->dayRate + night * t->nightRate;
        return 0;
    }
};

// ---- The program around your classes. ----
class SolarTariff : public Tariff {
    long long free, rate;

public:
    SolarTariff(long long free, long long rate) : free(free), rate(rate) {}
    long long cost(long long day, long long night) const override { return (max(0LL, day - free) + night) * rate; }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Tariff>> tariffs;
    map<string, shared_ptr<Meter>> meters;
    while (q--) {
        string name, who, tariff;
        long long a, b, c;
        cin >> name >> who;
        if (name == "slab") { cin >> a >> b >> c; tariffs[who] = make_shared<SlabTariff>(a, b, c); }
        else if (name == "flat") { cin >> a >> b; tariffs[who] = make_shared<FlatTariff>(a, b); }
        else if (name == "night") { cin >> a >> b; tariffs[who] = make_shared<NightTariff>(a, b); }
        else if (name == "solar") { cin >> a >> b; tariffs[who] = make_shared<SolarTariff>(a, b); }
        else if (name == "meter") { cin >> tariff; meters[who] = make_shared<Meter>(tariffs[tariff]); }
        else if (name == "use") { cin >> a >> b; meters[who]->use(a, b); }
        else if (name == "switch") { cin >> tariff; meters[who]->switchTo(tariffs[tariff]); }
        else cout << meters[who]->due() << "\n";
    }
}
