#include <bits/stdc++.h>
using namespace std;

struct ReadyListener {
    virtual ~ReadyListener() = default;
    virtual void ready(int number) = 0;
};

// The program owns every object and keeps it alive, so plain pointers and references are safe here.
struct Dish {
    int number, minutes;
};

class Kitchen {
    size_t stoves;
    ReadyListener* listener = nullptr;
    vector<Dish> onStoves;
    deque<Dish> queued;

    void start() {
        while (!queued.empty() && onStoves.size() < stoves) {
            onStoves.push_back(queued.front());
            queued.pop_front();
        }
    }

public:
    explicit Kitchen(int stoves) : stoves(stoves) {}
    void setListener(ReadyListener* given) { listener = given; }
    void cook(int number, int minutes) {
        queued.push_back({number, minutes});
        start();
    }
    void passTime(int minutes) {
        while (minutes--) {
            vector<Dish> left;
            vector<int> done;
            for (Dish dish : onStoves) {
                if (--dish.minutes == 0) done.push_back(dish.number);
                else left.push_back(dish);
            }
            onStoves = left;
            for (int number : done)
                if (listener) listener->ready(number);
            start();
        }
    }
    vector<int> cooking() const {
        vector<int> numbers;
        for (const Dish& dish : onStoves) numbers.push_back(dish.number);
        return numbers;
    }
};

class Counter : public ReadyListener {
    Kitchen& kitchen;
    int last = 0;
    map<string, deque<Dish>> lines;
    map<int, string> tableOf;
    vector<int> done;

    void give(const string& table) {
        Dish dish = lines[table].front();
        tableOf[dish.number] = table;
        kitchen.cook(dish.number, dish.minutes);
    }

public:
    explicit Counter(Kitchen& kitchen) : kitchen(kitchen) {}
    int order(const string& table, int minutes) {
        lines[table].push_back({++last, minutes});
        if (lines[table].size() == 1) give(table);
        return last;
    }
    void ready(int number) override {
        auto it = tableOf.find(number);
        if (it == tableOf.end()) return;
        string table = it->second;
        tableOf.erase(it);
        done.push_back(number);
        lines[table].pop_front();
        if (!lines[table].empty()) give(table);
    }
    vector<int> served() const { return done; }
    int waiting(const string& table) const {
        auto it = lines.find(table);
        return it == lines.end() ? 0 : (int)it->second.size();
    }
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
