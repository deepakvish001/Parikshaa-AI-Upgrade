#include <bits/stdc++.h>
using namespace std;

// What the app shows of an order.
struct Status {
    string status, refund;
    vector<int> refused;
};

class Orders {
public:
    Orders(int wait, int limit) {
        // TODO: keep the settings and what must be remembered
    }

    string event(int now, int id, int order, const string& kind, int at) {
        return "taken";
    }

    Status status(int order) {
        return {"none", "no", {}};
    }
};

// ---- The program around your class. ----
int main() {
    int q, wait, limit;
    cin >> q >> wait >> limit;
    Orders orders(wait, limit);
    for (int i = 1; i < q; i++) {
        string word, kind;
        int now, id, order, at;
        cin >> word;
        if (word == "event") {
            cin >> now >> id >> order >> kind >> at;
            cout << id << " " << orders.event(now, id, order, kind, at) << "\n";
            continue;
        }
        cin >> order;
        Status got = orders.status(order);
        cout << "order " << order << " " << got.status << " " << got.refund;
        if (got.refused.empty()) cout << " -";
        for (int refused : got.refused) cout << " " << refused;
        cout << "\n";
    }
}
