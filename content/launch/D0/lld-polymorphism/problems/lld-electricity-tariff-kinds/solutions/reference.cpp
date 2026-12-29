#include <bits/stdc++.h>
using namespace std;

struct Tariff {
    virtual ~Tariff() = default;
    virtual long long cost(long long day, long long night) const = 0;
};

class SlabTariff : public Tariff {
    long long limit, low, high;

public:
    SlabTariff(long long limit, long long low, long long high) : limit(limit), low(low), high(high) {}
    long long cost(long long day, long long night) const override {
        long long units = day + night, cheap = min(units, limit);
        return cheap * low + (units - cheap) * high;
    }
};

class FlatTariff : public Tariff {
    long long fixed, rate;

public:
    FlatTariff(long long fixed, long long rate) : fixed(fixed), rate(rate) {}
    long long cost(long long day, long long night) const override { return fixed + (day + night) * rate; }
};

class NightTariff : public Tariff {
    long long dayRate, nightRate;

public:
    NightTariff(long long dayRate, long long nightRate) : dayRate(dayRate), nightRate(nightRate) {}
    long long cost(long long day, long long night) const override { return day * dayRate + night * nightRate; }
};

class Meter {
    shared_ptr<Tariff> tariff;
    long long day = 0, night = 0, closed = 0;

public:
    explicit Meter(shared_ptr<Tariff> tariff) : tariff(move(tariff)) {}
    void use(long long d, long long n) {
        day += d;
        night += n;
    }
    void switchTo(shared_ptr<Tariff> next) {
        closed = due();
        day = night = 0;
        tariff = move(next);
    }
    long long due() const { return closed + tariff->cost(day, night); }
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
