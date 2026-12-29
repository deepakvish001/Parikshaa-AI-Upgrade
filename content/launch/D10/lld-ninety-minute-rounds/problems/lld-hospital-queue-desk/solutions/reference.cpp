#include <bits/stdc++.h>
using namespace std;

struct Board {
    virtual ~Board() = default;
    virtual void show(const string& department, const string& token) = 0;
};

struct Visit {
    string patient, token;
};

class Department {
    string name;
    int given = 0;
    vector<Visit> urgent, normal;

    static bool take(vector<Visit>& line, const string& patient, Visit& visit) {
        for (size_t i = 0; i < line.size(); i++) {
            if (line[i].patient != patient) continue;
            visit = line[i];
            line.erase(line.begin() + i);
            return true;
        }
        return false;
    }

public:
    explicit Department(string name) : name(std::move(name)) {}

    string join(const string& patient, bool isUrgent) {
        string token = name + "-" + to_string(++given);
        (isUrgent ? urgent : normal).push_back({patient, token});
        return token;
    }

    bool makeUrgent(const string& patient) {
        Visit visit;
        if (!take(normal, patient, visit)) return false;
        urgent.push_back(visit);
        return true;
    }

    // Takes the patient out; true when it was an emergency.
    bool drop(const string& patient) {
        Visit visit;
        return !take(normal, patient, visit) && take(urgent, patient, visit);
    }

    vector<Visit> line() const {
        vector<Visit> all = urgent;
        all.insert(all.end(), normal.begin(), normal.end());
        return all;
    }
};

class QueueDesk {
    shared_ptr<Board> board;
    map<string, shared_ptr<Department>> departments, place;  // place: patient -> department

    static shared_ptr<Department> at(const map<string, shared_ptr<Department>>& all, const string& key) {
        auto it = all.find(key);
        return it == all.end() ? nullptr : it->second;
    }

    string join(const shared_ptr<Department>& department, const string& patient, bool urgent) {
        place[patient] = department;
        return department->join(patient, urgent);
    }

public:
    explicit QueueDesk(shared_ptr<Board> board) : board(std::move(board)) {}

    bool addDepartment(const string& name) { return departments.emplace(name, make_shared<Department>(name)).second; }

    string arrive(const string& department, const string& patient) {
        auto to = at(departments, department);
        return !to || place.count(patient) ? "none" : join(to, patient, false);
    }

    bool emergency(const string& patient) {
        auto department = at(place, patient);
        return department && department->makeUrgent(patient);
    }

    string move(const string& patient, const string& department) {
        auto from = at(place, patient), to = at(departments, department);
        if (!from || !to || from == to) return "none";
        return join(to, patient, from->drop(patient));
    }

    bool leave(const string& patient) {
        auto department = at(place, patient);
        if (!department) return false;
        department->drop(patient);
        return place.erase(patient) > 0;
    }

    string callNext(const string& department) {
        auto from = at(departments, department);
        if (!from || from->line().empty()) return "none";
        Visit first = from->line().front();
        leave(first.patient);
        board->show(department, first.token);
        return first.token;
    }

    vector<string> waiting(const string& department) const {
        vector<string> tokens;
        if (auto from = at(departments, department))
            for (const Visit& visit : from->line()) tokens.push_back(visit.token);
        return tokens;
    }
};

// ---- The program around your classes. ----
struct WallBoard : Board {
    vector<string> shown;
    void show(const string& department, const string& token) override { shown.push_back(department + ":" + token); }
};

string text(bool b) { return b ? "yes" : "no"; }

string text(const vector<string>& list) {
    string words;
    for (const string& w : list) words += (words.empty() ? "" : " ") + w;
    return words.empty() ? "-" : words;
}

int main() {
    int q, k = 0;
    cin >> q;
    shared_ptr<WallBoard> boards[2] = {make_shared<WallBoard>(), make_shared<WallBoard>()};
    QueueDesk desks[2] = {QueueDesk(boards[0]), QueueDesk(boards[1])};
    while (q--) {
        string name, a, b;
        cin >> name;
        if (name == "hospital") { cin >> k; k--; continue; }
        QueueDesk& desk = desks[k];
        if (name != "board") cin >> a;
        if (name == "arrive" || name == "move") cin >> b;
        if (name == "dept") cout << text(desk.addDepartment(a));
        else if (name == "arrive") cout << desk.arrive(a, b);
        else if (name == "emergency") cout << text(desk.emergency(a));
        else if (name == "move") cout << desk.move(a, b);
        else if (name == "leave") cout << text(desk.leave(a));
        else if (name == "next") cout << desk.callNext(a);
        else if (name == "waiting") cout << text(desk.waiting(a));
        else { cout << text(boards[k]->shown); boards[k]->shown.clear(); }
        cout << "\n";
    }
}
