#include <bits/stdc++.h>
using namespace std;

class Cloakroom {
    struct Bag { int end, use, bag, d; };
    int size, uses = 0;
    unordered_map<int, Bag> shelf;
    priority_queue<array<int, 3>, vector<array<int, 3>>, greater<array<int, 3>>> order;

    bool fresh() {
        while (!order.empty()) {
            auto found = shelf.find(order.top()[2]);
            if (found != shelf.end() && found->second.use == order.top()[1]) return true;
            order.pop();
        }
        return false;
    }
    void clean(int t) {
        while (fresh() && order.top()[0] <= t) {
            shelf.erase(order.top()[2]);  // viz: gone
            order.pop();
        }
    }
    void store(int t, int token, int bag, int d) {
        ++uses;
        shelf[token] = {t + d, uses, bag, d};  // viz: store
        order.push({t + d, uses, token});
    }
public:
    Cloakroom(int capacity) : size(capacity) {}
    string put(int t, int token, int bag, int d) {
        clean(t);
        string answer = "OK";
        if (shelf.find(token) == shelf.end() && (int)shelf.size() == size) {
            fresh();
            int victim = order.top()[2];
            shelf.erase(victim);  // viz: out
            answer = "OUT " + to_string(victim);
        }
        store(t, token, bag, d);
        return answer;
    }
    string get(int t, int token) {
        clean(t);
        auto found = shelf.find(token);
        if (found == shelf.end()) return "NONE";
        Bag b = found->second;
        store(t, token, b.bag, b.d);
        return to_string(b.bag);
    }
    string take(int t, int token) {
        clean(t);
        auto found = shelf.find(token);
        if (found == shelf.end()) return "NONE";
        string answer = to_string(found->second.bag);
        shelf.erase(found);
        return answer;
    }
    int count(int t) {
        clean(t);
        return shelf.size();
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int size, q;
    cin >> size >> q;
    Cloakroom room(size);
    while (q--) {
        string op;
        int t, token;
        cin >> op >> t;
        if (op == "COUNT") {
            cout << room.count(t) << '\n';
            continue;
        }
        cin >> token;
        if (op == "PUT") {
            int bag, d;
            cin >> bag >> d;
            cout << room.put(t, token, bag, d) << '\n';
        } else if (op == "GET") {
            cout << room.get(t, token) << '\n';
        } else {
            cout << room.take(t, token) << '\n';
        }
    }
    return 0;
}
