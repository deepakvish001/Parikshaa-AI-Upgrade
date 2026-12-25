#include <iostream>
#include <list>
#include <memory>
#include <vector>
using namespace std;

class Gear {
    char kind;
    int id;
    static list<const Gear*> alive;

public:
    Gear(char kind, int id) : kind(kind), id(id) {
        alive.push_back(this);
        cout << '+' << kind << id << '\n';
    }
    Gear(const Gear& other) : kind(other.kind), id(other.id) {
        alive.push_back(this);
        cout << '*' << kind << id << '\n';
    }
    ~Gear() {
        alive.remove(this);
        cout << '-' << kind << id << '\n';
    }
    static int onSet() { return (int)alive.size(); }
};
list<const Gear*> Gear::alive;

class Shot {
    int id;
    Gear light;
    Gear camera;
    Gear mic;

public:
    Shot(int id) : id(id), light('L', id), camera('C', id), mic('M', id) {
        cout << "ready " << id << '\n';
    }
    ~Shot() {
        cout << "wrap " << id << '\n';
    }
};

void rehearse(Shot copy, int x) {
    cout << "rehearse " << x << '\n';
}

int main() {
    ios::sync_with_stdio(false);
    int q;
    cin >> q;
    vector<unique_ptr<Gear>> store;
    while (q--) {
        int t, x, y;
        cin >> t;
        if (t == 6) {
            cout << "onSet " << Gear::onSet() << '\n';
            continue;
        }
        cin >> x;
        if (t == 1) {
            Shot s(x);
            cout << "action " << x << '\n';
        } else if (t == 2) {
            Shot{x};
            cout << "after " << x << '\n';
        } else if (t == 3) {
            Shot s(x);
            rehearse(s, x);
            cout << "back " << x << '\n';
        } else if (t == 4) {
            cin >> y;
            Shot a(x);
            Shot b(y);
            cout << "action " << x << ' ' << y << '\n';
        } else {
            store.push_back(make_unique<Gear>('P', x));
        }
    }
    while (!store.empty()) store.pop_back();
    cout << "onSet " << Gear::onSet() << '\n';
    return 0;
}
