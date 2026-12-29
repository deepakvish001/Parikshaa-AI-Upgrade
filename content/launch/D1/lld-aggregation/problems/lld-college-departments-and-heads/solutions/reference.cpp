#include <bits/stdc++.h>
using namespace std;

class Teacher {
    static const int LIMIT = 20;
    string name_;
    int hours_ = 0;

public:
    explicit Teacher(string name) : name_(move(name)) {}
    string name() const { return name_; }
    int hours() const { return hours_; }
    bool changeHours(int change) {
        if (hours_ + change > LIMIT) return false;
        hours_ += change;
        return true;
    }
};

class Department {
    string name;
    Department* parent = nullptr;
    vector<shared_ptr<Department>> children;
    shared_ptr<Teacher> ownHead;
    map<shared_ptr<Teacher>, int> teaching;

    void collect(set<string>& names) const {
        if (ownHead) names.insert(ownHead->name());
        for (const auto& t : teaching) names.insert(t.first->name());
        for (const auto& child : children) child->collect(names);
    }

public:
    explicit Department(string name) : name(move(name)) {}
    shared_ptr<Department> open(string childName) {
        auto child = make_shared<Department>(move(childName));
        child->parent = this;
        children.push_back(child);
        return child;
    }
    string path() const { return parent ? parent->path() + "/" + name : name; }
    void setHead(shared_ptr<Teacher> teacher) { ownHead = move(teacher); }
    shared_ptr<Teacher> head() const { return !ownHead && parent ? parent->head() : ownHead; }
    bool engage(shared_ptr<Teacher> teacher, int hours) {
        auto here = teaching.find(teacher);
        if (!teacher->changeHours(hours - (here == teaching.end() ? 0 : here->second))) return false;
        teaching[teacher] = hours;
        return true;
    }
    int hours() const {
        int sum = 0;
        for (const auto& t : teaching) sum += t.second;
        for (const auto& child : children) sum += child->hours();
        return sum;
    }
    vector<string> people() const {
        set<string> names;
        collect(names);
        return vector<string>(names.begin(), names.end());
    }
    void close() {
        for (const auto& child : children) child->parent = nullptr;
        for (const auto& child : children) child->close();
        children.clear();
        for (const auto& t : teaching) t.first->changeHours(-t.second);
        teaching.clear();
        ownHead = nullptr;
        Department* above = parent;
        parent = nullptr;
        if (!above) return;
        auto& row = above->children;
        row.erase(find_if(row.begin(), row.end(), [this](const auto& c) { return c.get() == this; }));
    }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Department>> departments;
    map<string, shared_ptr<Teacher>> teachers;
    while (q--) {
        string name, a, b, c;
        cin >> name >> a;
        bool staff = name == "head" || name == "engage";
        if (staff || name == "top" || name == "open") cin >> b;
        if (name == "open" || name == "engage") cin >> c;
        if (name == "teacher") {
            if (teachers.count(a)) cout << "taken\n";
            else teachers[a] = make_shared<Teacher>(a);
        } else if (name == "top" || name == "open") {
            if (departments.count(a)) cout << "taken\n";
            else if (name == "top") departments[a] = make_shared<Department>(b);
            else if (!departments.count(b)) cout << "unknown\n";
            else {
                auto child = departments[b]->open(c);
                departments[a] = child;
            }
        } else if (name == "load") {
            if (teachers.count(a)) cout << teachers[a]->hours() << "\n";
            else cout << "unknown\n";
        } else if (!departments.count(a) || (staff && !teachers.count(b))) {
            cout << "unknown\n";
        } else {
            Department& d = *departments[a];
            if (name == "head") d.setHead(teachers[b]);
            else if (name == "engage") cout << (d.engage(teachers[b], stoi(c)) ? "yes\n" : "no\n");
            else if (name == "who") cout << (d.head() ? d.head()->name() : "nobody") << "\n";
            else if (name == "path") cout << d.path() << "\n";
            else if (name == "hours") cout << d.hours() << "\n";
            else if (name == "people") {
                vector<string> names = d.people();
                if (names.empty()) cout << "-";
                for (size_t i = 0; i < names.size(); i++) cout << (i ? " " : "") << names[i];
                cout << "\n";
            } else d.close();
        }
    }
}
