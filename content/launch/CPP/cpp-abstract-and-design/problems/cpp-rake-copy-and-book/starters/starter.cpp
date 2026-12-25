#include <iostream>
#include <memory>
#include <vector>
using namespace std;

// Write Coach, Sleeper, Chair and copyRake here.
struct Coach {
    bool book(int k) { return false; }
    int taken() const { return 0; }
    int fare() const { return 0; }
    virtual ~Coach() = default;
};
struct Sleeper : Coach { Sleeper(int cap) {} };
struct Chair : Coach { Chair(int cap) {} };
vector<unique_ptr<Coach>> copyRake(const vector<unique_ptr<Coach>>& rake) { return {}; }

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
