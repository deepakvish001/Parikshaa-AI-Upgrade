#include <bits/stdc++.h>
using namespace std;

class Teacher {
public:
    explicit Teacher(string name) {} // TODO
    string name() const { return ""; }
    int hours() const { return 0; }
};

class Department {
public:
    explicit Department(string name) {}
    shared_ptr<Department> open(string name) { return make_shared<Department>(name); }
    string path() const { return ""; }
    void setHead(shared_ptr<Teacher> teacher) {}
    shared_ptr<Teacher> head() const { return nullptr; }
    bool engage(shared_ptr<Teacher> teacher, int hours) { return false; }
    int hours() const { return 0; }
    vector<string> people() const { return {}; }
    void close() {}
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
