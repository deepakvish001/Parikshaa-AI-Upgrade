#include <bits/stdc++.h>
using namespace std;

struct Line {
    string item;
    long long price, quantity;
};

class Order {
public:
    void addItem(const string& item, long long price, long long quantity) {} // TODO
    bool setQuantity(const string& item, long long quantity) { return false; }
    long long total() const { return 0; }
    vector<shared_ptr<Line>> lines() const { return {}; }
    shared_ptr<Order> copy() const { return make_shared<Order>(); }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Order>> orders;
    while (q--) {
        string name, o, word;
        long long price, quantity;
        cin >> name >> o;
        if (!orders[o]) orders[o] = make_shared<Order>();
        auto order = orders[o];
        if (name == "add") {
            cin >> word >> price >> quantity;
            order->addItem(word, price, quantity);
        } else if (name == "set") {
            cin >> word >> quantity;
            cout << (order->setQuantity(word, quantity) ? "yes" : "no") << "\n";
        } else if (name == "total") {
            cout << order->total() << "\n";
        } else if (name == "show") {
            string text;
            for (const auto& x : order->lines())
                text += (text.empty() ? "" : " ") + x->item + ":" + to_string(x->price) + ":" + to_string(x->quantity);
            cout << (text.empty() ? "-" : text) << "\n";
        } else if (name == "scribble") {
            auto lines = order->lines();
            for (auto& x : lines) x->quantity = 0;
            lines.clear();
        } else {
            cin >> word;
            orders[word] = order->copy();
        }
    }
}
