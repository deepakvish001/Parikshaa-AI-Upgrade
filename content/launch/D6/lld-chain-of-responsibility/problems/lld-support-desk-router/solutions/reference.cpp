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
    string label;
    set<string> topics;
    int from, to, limit;
    shared_ptr<Clock> clock;
    map<string, int> open;

    bool atWork() const {
        int hour = clock->hour();
        return from < to ? from <= hour && hour < to : hour >= from || hour < to;
    }

public:
    Agent(string name, const vector<string>& topics, int from, int to, int limit, shared_ptr<Clock> clock)
        : label(move(name)), topics(topics.begin(), topics.end()), from(from), to(to), limit(limit), clock(move(clock)) {}
    string name() const override { return label; }
    bool offer(const Ticket& ticket) override {
        if (!topics.count(ticket.topic) || !atWork() || load() + ticket.weight > limit) return false;
        open[ticket.id] = ticket.weight;
        return true;
    }
    bool finish(const string& id) override { return open.erase(id) > 0; }
    int load() const {
        int sum = 0;
        for (const auto& entry : open) sum += entry.second;
        return sum;
    }
};

class Waiting : public Desk {
    string label;
    vector<Ticket> open;

public:
    explicit Waiting(string name) : label(move(name)) {}
    string name() const override { return label; }
    bool offer(const Ticket& ticket) override {
        open.push_back(ticket);
        return true;
    }
    bool finish(const string& id) override {
        for (size_t i = 0; i < open.size(); i++) {
            if (open[i].id == id) {
                open.erase(open.begin() + i);
                return true;
            }
        }
        return false;
    }
    vector<string> ids() const {
        vector<string> out;
        for (const auto& ticket : open) out.push_back(ticket.id);
        return out;
    }
    vector<Ticket> tickets() const { return open; }
};

class Router {
    shared_ptr<Waiting> waiting;
    vector<shared_ptr<Desk>> desks;
    map<string, shared_ptr<Desk>> holder;

    bool place(const Ticket& ticket) {
        for (const auto& desk : desks) {
            if (desk->offer(ticket)) {
                holder[ticket.id] = desk;
                return true;
            }
        }
        return false;
    }

public:
    explicit Router(shared_ptr<Waiting> waiting) : waiting(move(waiting)) {}
    void add(shared_ptr<Desk> desk) { desks.push_back(move(desk)); }
    string route(const Ticket& ticket) {
        if (holder.count(ticket.id)) return "again";
        if (!place(ticket)) {
            waiting->offer(ticket);
            holder[ticket.id] = waiting;
        }
        return holder[ticket.id]->name();
    }
    string close(const string& id) {
        auto it = holder.find(id);
        if (it == holder.end()) return "none";
        auto desk = it->second;
        holder.erase(it);
        desk->finish(id);
        return desk->name();
    }
    vector<string> retry() {
        vector<string> taken;
        for (const Ticket& ticket : waiting->tickets()) {
            if (!place(ticket)) continue;
            waiting->finish(ticket.id);
            taken.push_back(ticket.id);
        }
        return taken;
    }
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
