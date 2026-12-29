#include <bits/stdc++.h>
using namespace std;

struct AttendanceStore {
    virtual ~AttendanceStore() = default;
    virtual void save(int day, int roll) = 0;
    virtual bool has(int day, int roll) const = 0;
    virtual vector<int> rolls(int day) const = 0;
};

class MemoryStore : public AttendanceStore {
    map<int, vector<int>> rows;

public:
    void save(int day, int roll) override { rows[day].push_back(roll); }
    bool has(int day, int roll) const override {
        vector<int> there = rolls(day);
        return find(there.begin(), there.end(), roll) != there.end();
    }
    vector<int> rolls(int day) const override {
        auto it = rows.find(day);
        return it == rows.end() ? vector<int>() : it->second;
    }
};

class AttendanceApp {
    shared_ptr<AttendanceStore> store;

public:
    explicit AttendanceApp(shared_ptr<AttendanceStore> store) : store(move(store)) {}
    bool mark(int day, int roll) {
        if (store->has(day, roll)) return false;
        store->save(day, roll);
        return true;
    }
    int present(int day) const { return store->rolls(day).size(); }
    vector<int> absent(int day, int size) const {
        vector<int> rolls = store->rolls(day), answer;
        set<int> there(rolls.begin(), rolls.end());
        for (int r = 1; r <= size; r++)
            if (!there.count(r)) answer.push_back(r);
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
