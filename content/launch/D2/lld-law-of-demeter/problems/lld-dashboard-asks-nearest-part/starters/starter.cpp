#include <bits/stdc++.h>
using namespace std;

struct Part {
    virtual ~Part() = default;
    virtual int openTasks() const = 0;
    virtual int hoursLeft() const = 0;
    virtual int lastDay() const = 0;
};

class Task : public Part {
public:
    int hours, day;
    Task(int hours, int day) : hours(hours), day(day) {}
    void work(int done) { hours = max(0, hours - done); }
    int openTasks() const override { return 0; } // TODO
    int hoursLeft() const override { return 0; }
    int lastDay() const override { return 0; }
};

class Member : public Part {
public:
    vector<shared_ptr<Part>> tasks;
    void add(shared_ptr<Part> part) { tasks.push_back(move(part)); }
    int openTasks() const override { return 0; }
    int hoursLeft() const override { return 0; }
    int lastDay() const override { return 0; }
};

class Team : public Part {
public:
    vector<shared_ptr<Part>> members;
    void add(shared_ptr<Part> part) { members.push_back(move(part)); }
    int openTasks() const override { return 0; }
    int hoursLeft() const override { return 0; }
    int lastDay() const override { return 0; }
};

class Project : public Part {
public:
    int reserve;
    vector<shared_ptr<Part>> teams;
    explicit Project(int reserve) : reserve(reserve) {}
    void add(shared_ptr<Part> part) { teams.push_back(move(part)); }
    int openTasks() const override { return 0; }
    int hoursLeft() const override { return 0; }
    int lastDay() const override { return 0; }
};

class Dashboard {
    struct Numbers {
        int count = 0, hours = 0, day = 0;
    };

    vector<pair<string, shared_ptr<Part>>> projects;

    static Numbers numbers(const shared_ptr<Part>& watched) {
        Numbers n;
        auto project = dynamic_pointer_cast<Project>(watched);
        if (!project) return n;
        for (auto& t : project->teams) {
            auto team = dynamic_pointer_cast<Team>(t);
            if (!team) continue;
            for (auto& m : team->members) {
                auto member = dynamic_pointer_cast<Member>(m);
                if (!member) continue;
                for (auto& part : member->tasks) {
                    auto task = dynamic_pointer_cast<Task>(part);
                    if (!task || task->hours == 0) continue;
                    n.count++;
                    n.hours += task->hours;
                    n.day = max(n.day, task->day);
                }
            }
        }
        if (n.count) n.hours += project->reserve;
        return n;
    }

public:
    bool watch(const string& name, shared_ptr<Part> part) {
        for (auto& p : projects) if (p.first == name) return false;
        projects.push_back({name, move(part)});
        return true;
    }

    string line(const string& name) const {
        for (auto& p : projects) {
            if (p.first != name) continue;
            Numbers n = numbers(p.second);
            if (n.count == 0) return name + " done";
            return name + " " + to_string(n.count) + " open " + to_string(n.hours) + " h day " + to_string(n.day);
        }
        return "unknown";
    }

    string busiest() const {
        string best = "-";
        int most = 0;
        for (auto& p : projects) {
            int hours = numbers(p.second).hours;
            if (hours > most) { best = p.first; most = hours; }
        }
        return best;
    }
};

// ---- The program around your classes. ----
class Vendor : public Part {
    int open, hours, day;

public:
    Vendor(int open, int hours, int day) : open(open), hours(hours), day(day) {}
    void deliver() { open = hours = day = 0; }
    int openTasks() const override { return open; }
    int hoursLeft() const override { return hours; }
    int lastDay() const override { return day; }
};

void put(const shared_ptr<Part>& group, const shared_ptr<Part>& part) {
    if (auto team = dynamic_pointer_cast<Team>(group)) team->add(part);
    else if (auto project = dynamic_pointer_cast<Project>(group)) project->add(part);
    else dynamic_pointer_cast<Member>(group)->add(part);
}

int main() {
    int q;
    cin >> q;
    Dashboard board;
    map<string, shared_ptr<Part>> parts;
    map<string, shared_ptr<Task>> tasks;
    while (q--) {
        string name, id, other;
        int a, b, c;
        cin >> name;
        if (name == "busiest") { cout << board.busiest() << "\n"; continue; }
        cin >> id;
        if (name == "member") parts[id] = make_shared<Member>();
        else if (name == "team") parts[id] = make_shared<Team>();
        else if (name == "project") { cin >> a; parts[id] = make_shared<Project>(a); }
        else if (name == "vendor") { cin >> a >> b >> c; parts[id] = make_shared<Vendor>(a, b, c); }
        else if (name == "deliver") dynamic_pointer_cast<Vendor>(parts[id])->deliver();
        else if (name == "task") { cin >> other >> a >> b; tasks[id] = make_shared<Task>(a, b); put(parts[other], tasks[id]); }
        else if (name == "work") { cin >> a; tasks[id]->work(a); }
        else if (name == "add") { cin >> other; put(parts[id], parts[other]); }
        else if (name == "watch") cout << (board.watch(id, parts[id]) ? "yes" : "no") << "\n";
        else cout << board.line(id) << "\n";
    }
}
