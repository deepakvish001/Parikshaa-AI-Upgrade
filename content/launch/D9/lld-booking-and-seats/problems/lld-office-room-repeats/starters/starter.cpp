#include <bits/stdc++.h>
using namespace std;

struct Repeat {
    virtual ~Repeat() = default;
    virtual vector<int> days(int first) = 0;
};

class Once : public Repeat {
public:
    vector<int> days(int first) override { return {}; }
};

class Every : public Repeat {
public:
    Every(int gap, int times) {} // TODO
    vector<int> days(int first) override { return {}; }
};

class RoomBooker {
public:
    bool addRoom(const string& room) { return false; }
    int book(const string& room, Repeat& repeat, int first, int start, int end) { return 0; }
    bool skipDay(int number, int day) { return false; }
    int cancel(int number) { return 0; }
    vector<string> busy(const string& room, int day) const { return {}; }
    vector<string> free(int day, int start, int end) const { return {}; }
};

// ---- The program around your classes. ----
class Rota : public Repeat {
public:
    vector<int> offsets;
    vector<int> days(int first) override {
        vector<int> out;
        for (int d : offsets) out.push_back(first + d);
        return out;
    }
};

string show(const vector<string>& list) {
    string text;
    for (const string& x : list) text += (text.empty() ? "" : " ") + x;
    return text.empty() ? "-" : text;
}

int main() {
    int q;
    cin >> q;
    RoomBooker desk;
    while (q--) {
        string name, room;
        int a, b, c;
        cin >> name;
        if (name == "room") { cin >> room; cout << (desk.addRoom(room) ? "yes" : "no"); }
        else if (name == "skip") { cin >> a >> b; cout << (desk.skipDay(a, b) ? "yes" : "no"); }
        else if (name == "cancel") { cin >> a; cout << desk.cancel(a); }
        else if (name == "busy") { cin >> room >> a; cout << show(desk.busy(room, a)); }
        else if (name == "free") { cin >> a >> b >> c; cout << show(desk.free(a, b, c)); }
        else {
            cin >> room >> a >> b >> c;
            unique_ptr<Repeat> repeat;
            if (name == "once") repeat = make_unique<Once>();
            else if (name == "every") {
                int gap, times;
                cin >> gap >> times;
                repeat = make_unique<Every>(gap, times);
            } else {
                int k;
                cin >> k;
                auto rota = make_unique<Rota>();
                rota->offsets.resize(k);
                for (int& d : rota->offsets) cin >> d;
                repeat = move(rota);
            }
            cout << desk.book(room, *repeat, a, b, c);
        }
        cout << "\n";
    }
}
