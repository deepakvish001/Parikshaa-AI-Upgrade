#include <bits/stdc++.h>
using namespace std;

struct ReadyListener {
    virtual ~ReadyListener() = default;
    virtual void ready(int number) = 0;
};

// The program owns every object and keeps it alive, so plain pointers and references are safe here.
class Kitchen {
public:
    explicit Kitchen(int stoves) {} // TODO
    void setListener(ReadyListener* listener) {}
    void cook(int number, int minutes) {}
    void passTime(int minutes) {}
    vector<int> cooking() const { return {}; }
};

class Counter : public ReadyListener {
public:
    explicit Counter(Kitchen& kitchen) {}
    int order(const string& table, int minutes) { return 0; }
    void ready(int number) override {}
    vector<int> served() const { return {}; }
    int waiting(const string& table) const { return 0; }
};

// ---- The program around your classes. ----
struct Board : public ReadyListener {
    ReadyListener& following;
    vector<int> heard;
    explicit Board(ReadyListener& following) : following(following) {}
    void ready(int number) override {
        heard.push_back(number);
        following.ready(number);
    }
};

void show(const vector<int>& list) {
    if (list.empty()) cout << "-";
    for (size_t i = 0; i < list.size(); i++) cout << (i ? " " : "") << list[i];
    cout << "\n";
}

int main() {
    unique_ptr<Kitchen> kitchen;
    unique_ptr<Counter> counter;
    unique_ptr<Board> board;
    int staff = 5000, q, x;
    auto open = [&](int stoves) {
        kitchen = make_unique<Kitchen>(stoves);
        counter = make_unique<Counter>(*kitchen);
        kitchen->setListener(counter.get());
        board = make_unique<Board>(*counter);
        staff = 5000;
    };

    open(2);
    cin >> q;
    while (q--) {
        string name, table;
        cin >> name;
        if (name == "open") { cin >> x; open(x); }
        else if (name == "order") { cin >> table >> x; cout << counter->order(table, x) << "\n"; }
        else if (name == "waiting") { cin >> table; cout << counter->waiting(table) << "\n"; }
        else if (name == "served") show(counter->served());
        else if (name == "pass") { cin >> x; kitchen->passTime(x); }
        else if (name == "cooking") show(kitchen->cooking());
        else if (name == "staff") { cin >> x; kitchen->cook(++staff, x); }
        else if (name == "board") {
            auto fresh = make_unique<Board>(*counter);
            kitchen->setListener(fresh.get());
            board = move(fresh);
        } else show(board->heard);
    }
}
