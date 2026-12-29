#include <bits/stdc++.h>
using namespace std;

struct AttendanceStore {
    virtual ~AttendanceStore() = default;
    virtual void save(int day, int roll) = 0;
    virtual bool has(int day, int roll) const = 0;
    virtual vector<int> rolls(int day) const = 0;
};

class MemoryStore : public AttendanceStore {
public:
    void save(int day, int roll) override {} // TODO
    bool has(int day, int roll) const override { return false; }
    vector<int> rolls(int day) const override { return {}; }
};

class AttendanceApp {
    map<int, set<int>> rows;  // the app's own database: day -> rolls

public:
    explicit AttendanceApp(shared_ptr<AttendanceStore> store) {}
    bool mark(int day, int roll) { return rows[day].insert(roll).second; }
    int present(int day) { return rows[day].size(); }
    vector<int> absent(int day, int size) {
        vector<int> answer;
        for (int r = 1; r <= size; r++)
            if (!rows[day].count(r)) answer.push_back(r);
        return answer;
    }
};

// ---- The program around your classes. ----
class BookStore : public AttendanceStore {
    vector<pair<int, int>> lines;

public:
    void save(int day, int roll) override { lines.insert(lines.begin(), {day, roll}); }
    bool has(int day, int roll) const override {
        return find(lines.begin(), lines.end(), make_pair(day, roll)) != lines.end();
    }

    vector<int> rolls(int day) const override {
        vector<int> answer;
        for (auto& [d, r] : lines)
            if (d == day) answer.push_back(r);
        return answer;
    }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<AttendanceStore>> stores;
    map<string, shared_ptr<AttendanceApp>> apps;
    while (q--) {
        string name, app, word;
        int day, number;
        cin >> name >> app;
        if (name == "open" || name == "share") {
            cin >> word;
            shared_ptr<AttendanceStore> store;
            if (name == "share") store = stores[word];
            else if (word == "memory") store = make_shared<MemoryStore>();
            else store = make_shared<BookStore>();
            stores[app] = store;
            apps[app] = make_shared<AttendanceApp>(store);
            continue;
        }
        cin >> day;
        if (name == "present") {
            cout << apps[app]->present(day) << "\n";
            continue;
        }
        cin >> number;
        if (name == "put") {
            if (!stores[app]->has(day, number)) stores[app]->save(day, number);
        } else if (name == "mark") {
            cout << (apps[app]->mark(day, number) ? "yes" : "no") << "\n";
        } else {
            vector<int> answer = apps[app]->absent(day, number);
            for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
            cout << (answer.empty() ? "-\n" : "\n");
        }
    }
}
