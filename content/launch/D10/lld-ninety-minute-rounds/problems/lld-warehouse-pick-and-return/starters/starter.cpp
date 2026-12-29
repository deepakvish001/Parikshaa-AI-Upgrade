#include <bits/stdc++.h>
using namespace std;

struct Walk {
    virtual ~Walk() = default;
    virtual int rank(const string& rack, int pieces) const = 0;
};

class Warehouse {
public:
    explicit Warehouse(shared_ptr<Walk> walk) {} // TODO
    bool addRack(const string& rack, int room) { return false; }
    vector<string> putAway(const string& item, int quantity) { return {}; }
    int available(const string& item) const { return 0; }
    bool reserve(const string& order, const string& item, int quantity) { return false; }
    vector<string> pick(const string& order) { return {}; }
    bool cancel(const string& order) { return false; }
    string takeBack(const string& order, const string& item, int quantity, bool good) { return ""; }
    int damaged(const string& item) const { return 0; }
    vector<string> show(const string& rack) const { return {}; }
};

// ---- The program around your classes. ----
struct Nearest : Walk {
    map<string, int> steps;
    int rank(const string& rack, int) const override { return steps.at(rack); }
};

struct Fullest : Walk {
    int rank(const string&, int pieces) const override { return -pieces; }
};

struct Emptiest : Walk {
    int rank(const string&, int pieces) const override { return pieces; }
};

string say(bool b) { return b ? "yes" : "no"; }

string say(const vector<string>& rows) {
    string text;
    for (const auto& x : rows) text += (text.empty() ? "" : " ") + x;
    return text.empty() ? "-" : text;
}

int main() {
    int q;
    cin >> q;
    unique_ptr<Warehouse> house;
    shared_ptr<Nearest> nearest;
    while (q--) {
        string name, a, item, state;
        int n, far;
        cin >> name >> a;
        if (name == "house") {
            nearest = make_shared<Nearest>();
            shared_ptr<Walk> walk = nearest;
            if (a == "fullest") walk = make_shared<Fullest>();
            if (a == "emptiest") walk = make_shared<Emptiest>();
            house = make_unique<Warehouse>(walk);
            continue;
        }
        if (name == "rack") {
            cin >> n >> far;
            bool added = house->addRack(a, n);
            if (added) nearest->steps[a] = far;
            cout << say(added);
        }
        else if (name == "put") { cin >> n; cout << say(house->putAway(a, n)); }
        else if (name == "available") cout << house->available(a);
        else if (name == "damaged") cout << house->damaged(a);
        else if (name == "show") cout << say(house->show(a));
        else if (name == "reserve") { cin >> item >> n; cout << say(house->reserve(a, item, n)); }
        else if (name == "pick") cout << say(house->pick(a));
        else if (name == "cancel") cout << say(house->cancel(a));
        else { cin >> item >> n >> state; cout << house->takeBack(a, item, n, state == "good"); }
        cout << "\n";
    }
}
