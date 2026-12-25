#include <iostream>
#include <map>
#include <set>
#include <vector>
using namespace std;

struct Ticket {
    int severity;
    int token;
    int id;
};

struct Turn {
    bool operator()(const Ticket& a, const Ticket& b) const {
        if (a.severity != b.severity) return a.severity > b.severity;
        return a.token < b.token;
    }
};

class Ward {
    set<Ticket, Turn> line;
    map<int, Ticket> where;
    int clock = 0;

public:
    bool arrive(int id, int severity) {
        if (where.count(id)) return false;
        Ticket t{severity, ++clock, id};
        where[id] = t;
        line.insert(t);
        return true;
    }
    int call() {
        if (where.empty()) return -1;
        auto best = where.begin();
        for (auto p = where.begin(); p != where.end(); ++p)
            if (Turn()(p->second, best->second)) best = p;
        int id = best->first;
        line.erase(best->second);
        where.erase(best);
        return id;
    }
    bool change(int id, int severity) {
        auto it = where.find(id);
        if (it == where.end()) return false;
        line.erase(it->second);
        it->second.severity = severity;
        line.insert(it->second);
        return true;
    }
    bool leave(int id) {
        auto it = where.find(id);
        if (it == where.end()) return false;
        line.erase(it->second);
        where.erase(it);
        return true;
    }
    int last() {
        if (where.empty()) return -1;
        auto worst = where.begin();
        for (auto p = where.begin(); p != where.end(); ++p)
            if (Turn()(worst->second, p->second)) worst = p;
        return worst->first;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    Ward ward;
    int q;
    cin >> q;
    while (q--) {
        int kind, id = 0, severity = 0;
        cin >> kind;
        if (kind == 2) {
            cout << ward.call() << '\n';
        } else if (kind == 5) {
            cout << ward.last() << '\n';
        } else {
            cin >> id;
            bool ok;
            if (kind == 4) {
                ok = ward.leave(id);
            } else {
                cin >> severity;
                ok = kind == 1 ? ward.arrive(id, severity) : ward.change(id, severity);
            }
            cout << (ok ? "yes" : "no") << '\n';
        }
    }
    return 0;
}
