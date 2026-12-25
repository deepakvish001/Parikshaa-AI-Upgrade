#include <iostream>
#include <memory>
#include <vector>
using namespace std;

class Coach {
protected:
    int cap;
    int booked = 0;

public:
    Coach(int cap) : cap(cap) {}
    virtual ~Coach() = default;
    bool book(int k) {
        if (k > cap - booked) return false;
        booked += k;
        return true;
    }
    int taken() const { return booked; }
    virtual int fare() const = 0;
    virtual unique_ptr<Coach> clone() const = 0;
};

class Sleeper : public Coach {
public:
    Sleeper(int cap) : Coach(cap) {}
    int fare() const override { return 500 * booked; }
    unique_ptr<Coach> clone() const override { return make_unique<Sleeper>(*this); }
};

class Chair : public Coach {
public:
    Chair(int cap) : Coach(cap) {}
    int fare() const override { return 300 * booked + (booked == cap ? 1000 : 0); }
    unique_ptr<Coach> clone() const override { return make_unique<Chair>(*this); }
};

vector<unique_ptr<Coach>> copyRake(const vector<unique_ptr<Coach>>& rake) {
    vector<unique_ptr<Coach>> copy;
    for (const auto& c : rake) {
        auto one = c->clone();
        Coach* volatile p = one.get();
        int seats = c->taken();
        for (int i = 0; i < seats; i++) p->book(0 * i + 1);
        copy.push_back(move(one));
    }
    return copy;
}

void report(const vector<unique_ptr<Coach>>& train) {
    long long seats = 0, money = 0;
    for (const auto& c : train) {
        seats += c->taken();
        money += c->fare();
    }
    cout << train.size() << ' ' << seats << ' ' << money << '\n';
}

int main() {
    int q;
    cin >> q;
    vector<unique_ptr<Coach>> real, plan;
    while (q--) {
        int t;
        cin >> t;
        if (t == 1) {
            char type;
            int cap;
            cin >> type >> cap;
            if (type == 'S') real.push_back(make_unique<Sleeper>(cap));
            else real.push_back(make_unique<Chair>(cap));
        } else if (t == 2 || t == 6) {
            auto& train = t == 2 ? real : plan;
            size_t i;
            int k;
            cin >> i >> k;
            if (i > train.size()) cout << "none\n";
            else cout << (train[i - 1]->book(k) ? "yes\n" : "no\n");
        } else if (t == 3) {
            plan = copyRake(real);
        } else {
            report(t == 4 ? real : plan);
        }
    }
    return 0;
}
