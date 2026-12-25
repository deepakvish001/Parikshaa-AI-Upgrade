#include <cstdlib>
#include <functional>
#include <iostream>
#include <string>
using namespace std;

template <class T, class Compare = less<T>>
class Keeper {
    Compare comp;
    T top{};
    int changed = 0;

public:
    Keeper(Compare c = Compare()) : comp(c) {}
    void add(const T& x) {
        if (changed == 0 || Compare()(x, top)) {
            top = x;
            changed++;
        }
    }
    const T& best() const { return top; }
    int changes() const { return changed; }
};

struct Train {
    int id;
    int delay;
};

struct MoreDelay {
    bool operator()(const Train& a, const Train& b) const { return a.delay > b.delay; }
};

struct Nearest {
    int target = 0;
    bool operator()(int a, int b) const { return abs(a - target) < abs(b - target); }
};

int main() {
    int target, q;
    cin >> target >> q;
    Keeper<int> departure;
    Keeper<long long, greater<long long>> fare;
    Keeper<string> station;
    Keeper<Train, MoreDelay> late;
    Keeper<int, Nearest> platform(Nearest{target});
    while (q--) {
        int op;
        cin >> op;
        if (op == 1) {
            int m;
            cin >> m;
            departure.add(m);
            cout << departure.best() << ' ' << departure.changes() << '\n';
        } else if (op == 2) {
            long long f;
            cin >> f;
            fare.add(f);
            cout << fare.best() << ' ' << fare.changes() << '\n';
        } else if (op == 3) {
            string s;
            cin >> s;
            station.add(s);
            cout << station.best() << ' ' << station.changes() << '\n';
        } else if (op == 4) {
            Train t;
            cin >> t.id >> t.delay;
            late.add(t);
            cout << late.best().id << ' ' << late.changes() << '\n';
        } else if (op == 5) {
            int p;
            cin >> p;
            platform.add(p);
            cout << platform.best() << ' ' << platform.changes() << '\n';
        } else {
            int m;
            cin >> m;
            Keeper<int> trial = departure;
            trial.add(m);
            cout << trial.best() << ' ';
            if (departure.changes() == 0)
                cout << "none\n";
            else
                cout << departure.best() << '\n';
        }
    }
    return 0;
}
