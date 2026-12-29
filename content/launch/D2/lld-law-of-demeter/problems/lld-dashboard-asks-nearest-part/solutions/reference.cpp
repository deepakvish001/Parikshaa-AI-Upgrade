#include <bits/stdc++.h>
using namespace std;

struct Part {
    virtual ~Part() = default;
    virtual int openTasks() const = 0;
    virtual int hoursLeft() const = 0;
    virtual int lastDay() const = 0;
};

class Task : public Part {
    int hours, day;

public:
    Task(int hours, int day) : hours(hours), day(day) {}
    void work(int done) { hours = max(0, hours - done); }
    int openTasks() const override { return hours > 0 ? 1 : 0; }
    int hoursLeft() const override { return hours; }
    int lastDay() const override { return hours > 0 ? day : 0; }
};

class Group : public Part {
    vector<shared_ptr<Part>> parts;

public:
    void add(shared_ptr<Part> part) { parts.push_back(move(part)); }
    int openTasks() const override {
        int sum = 0;
        for (const auto& p : parts) sum += p->openTasks();
        return sum;
    }
    int hoursLeft() const override {
        int sum = 0;
        for (const auto& p : parts) sum += p->hoursLeft();
        return sum;
    }
    int lastDay() const override {
        int day = 0;
        for (const auto& p : parts) day = max(day, p->lastDay());
        return day;
    }
};

class Member : public Group {};

class Team : public Group {};

class Project : public Group {
    int reserve;

public:
    explicit Project(int reserve) : reserve(reserve) {}
    int hoursLeft() const override { return openTasks() ? Group::hoursLeft() + reserve : 0; }
};

class Dashboard {
    vector<pair<string, shared_ptr<Part>>> watched;

public:
    bool watch(const string& name, shared_ptr<Part> part) {
        for (const auto& w : watched) if (w.first == name) return false;
        watched.push_back({name, move(part)});
        return true;
    }
    string line(const string& name) const {
        for (const auto& [known, part] : watched) {
            if (known != name) continue;
            int open = part->openTasks();
            if (open == 0) return name + " done";
            return name + " " + to_string(open) + " open " + to_string(part->hoursLeft()) + " h day " +
                   to_string(part->lastDay());
        }
        return "unknown";
    }
    string busiest() const {
        string best = "-";
        int most = 0;
        for (const auto& [name, part] : watched) {
            int hours = part->hoursLeft();
            if (hours > most) {
                best = name;
                most = hours;
            }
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
