#include <iostream>
#include <queue>
#include <vector>
using namespace std;

struct Parcel {
    int id, cls, grams, stamp;
};

struct ServeAfter {
    bool operator()(const Parcel& a, const Parcel& b) const {
        if (a.grams != b.grams) return a.grams > b.grams;
        if (a.cls != b.cls) return a.cls > b.cls;
        return a.stamp > b.stamp;
    }
};

int main() {
    int q, made = 0, clock = 0;
    cin >> q;
    priority_queue<Parcel, vector<Parcel>, ServeAfter> line;
    while (q--) {
        char op;
        cin >> op;
        if (op == 'A') {
            Parcel p;
            cin >> p.cls >> p.grams;
            p.id = ++made;
            p.stamp = ++clock;
            line.push(p);
        } else if (line.empty()) {
            cout << -1 << '\n';
        } else {
            Parcel p = line.top();
            line.pop();
            cout << p.id << '\n';
            if (op == 'R') {
                p.stamp = ++clock;
                line.push(p);
            }
        }
    }
    cout << "left " << line.size() << '\n';
    return 0;
}
