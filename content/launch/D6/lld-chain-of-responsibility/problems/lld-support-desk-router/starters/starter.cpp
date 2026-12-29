#include <bits/stdc++.h>
using namespace std;

struct Ticket {
    string id, topic;
    int weight;
};

struct Clock {
    virtual ~Clock() = default;
    virtual int hour() const = 0;
};

struct Desk {
    virtual ~Desk() = default;
    virtual string name() const = 0;
    virtual bool offer(const Ticket& ticket) = 0;
    virtual bool finish(const string& id) = 0;
};

class Agent : public Desk {
public:
    Agent(string name, const vector<string>& topics, int from, int to, int limit, shared_ptr<Clock> clock) {} // TODO
    string name() const override { return ""; }
    bool offer(const Ticket& ticket) override { return false; }
    bool finish(const string& id) override { return false; }
    int load() const { return 0; }
};

class Waiting : public Desk {
public:
    explicit Waiting(string name) {}
    string name() const override { return ""; }
    bool offer(const Ticket& ticket) override { return false; }
    bool finish(const string& id) override { return false; }
    vector<string> ids() const { return {}; }
};

class Router {
public:
    explicit Router(shared_ptr<Waiting> waiting) {}
    void add(shared_ptr<Desk> desk) {}
    string route(const Ticket& ticket) { return ""; }
    string close(const string& id) { return ""; }
    vector<string> retry() { return {}; }
};

// ---- The program around your classes. ----
struct WallClock : Clock {
    int now = 9;
    int hour() const override { return now; }
};

struct Robot : Desk {
    string label;
    size_t n;
    set<string> open;
    vector<string> offers;
    Robot(string label, size_t n) : label(move(label)), n(n) {}
    string name() const override { return label; }
    bool offer(const Ticket& ticket) override {
        offers.push_back(ticket.id);
        return ticket.weight == 1 && open.size() < n && open.insert(ticket.id).second;
    }

    bool finish(const string& id) override { return open.erase(id) > 0; }
};

void show(const vector<string>& ids) {
    if (ids.empty()) cout << "-";
    for (size_t i = 0; i < ids.size(); i++) cout << (i ? " " : "") << ids[i];
    cout << "\n";
}

int main() {
    string row;
    getline(cin, row);
    int q = stoi(row);
    auto clock = make_shared<WallClock>();
    auto rest = make_shared<Waiting>("rest");
    Router router(rest);
    map<string, shared_ptr<Agent>> agents;
    map<string, shared_ptr<Robot>> robots;
    vector<string> topics;
    while (q--) {
        getline(cin, row);
        istringstream in(row);
        string word, name, topic;
        int x, y, z;
        in >> word >> name;
        if (word == "agent") {
            in >> x >> y >> z;
            topics.clear();
            while (in >> topic) topics.push_back(topic);
            agents[name] = make_shared<Agent>(name, topics, x, y, z, clock);
            router.add(agents[name]);
        } else if (word == "robot") {
            in >> x;
            robots[name] = make_shared<Robot>(name, x);
            router.add(robots[name]);
        } else if (word == "time") clock->now = stoi(name);
        else if (word == "route") {
            in >> topic >> x;
            cout << router.route(Ticket{name, topic, x}) << "\n";
        } else if (word == "close") cout << router.close(name) << "\n";
        else if (word == "retry") show(router.retry());
        else if (word == "waiting") show(rest->ids());
        else if (word == "load") cout << agents[name]->load() << "\n";
        else {
            show(robots[name]->offers);
            robots[name]->offers.clear();
        }
    }
}
