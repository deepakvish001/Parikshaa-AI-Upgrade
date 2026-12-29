#include <bits/stdc++.h>
using namespace std;

struct Line {
    string item;
    long long price, quantity;
};

class Order {
    vector<Line> own;

    vector<Line>::iterator find(const string& item) {
        return find_if(own.begin(), own.end(), [&](const Line& x) { return x.item == item; });
    }

public:
    void addItem(const string& item, long long price, long long quantity) {
        auto line = find(item);
        if (line != own.end()) line->quantity += quantity;
        else own.push_back({item, price, quantity});
    }
    bool setQuantity(const string& item, long long quantity) {
        auto line = find(item);
        if (line == own.end()) return false;
        line->quantity = quantity;
        if (quantity == 0) own.erase(line);
        return true;
    }
    long long total() const {
        long long sum = 0;
        for (const Line& x : own) sum += x.price * x.quantity;
        return sum;
    }
    vector<shared_ptr<Line>> lines() const {
        vector<shared_ptr<Line>> fresh;
        for (const Line& x : own) fresh.push_back(make_shared<Line>(x));
        return fresh;
    }
    shared_ptr<Order> copy() const { return make_shared<Order>(*this); }  // the lines are values: new ones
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
