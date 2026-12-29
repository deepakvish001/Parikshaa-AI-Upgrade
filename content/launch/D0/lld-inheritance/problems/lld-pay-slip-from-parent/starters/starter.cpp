#include <bits/stdc++.h>
using namespace std;

class Employee {
public:
    explicit Employee(int basic) {} // TODO
    virtual ~Employee() = default;
    void takeLeave(int days) {}
    virtual vector<int> parts() const { return {}; }
    int pay() const { return 0; }
    string slip() const { return ""; }
};

class Manager : public Employee {
public:
    Manager(int basic, int team) : Employee(basic) {}
    vector<int> parts() const override { return {}; }
};

class Salesperson : public Employee {
public:
    Salesperson(int basic, int sales) : Employee(basic) {}
    vector<int> parts() const override { return {}; }
};

// ---- The program around your classes. ----
class Director : public Manager {
public:
    using Manager::Manager;
    vector<int> parts() const override {
        vector<int> all = Manager::parts();
        all.push_back(5000);
        return all;
    }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Employee>> staff;
    while (q--) {
        string word, name;
        int a, b;
        cin >> word >> name;
        if (word == "employee") { cin >> a; staff[name] = make_shared<Employee>(a); }
        else if (word == "manager") { cin >> a >> b; staff[name] = make_shared<Manager>(a, b); }
        else if (word == "sales") { cin >> a >> b; staff[name] = make_shared<Salesperson>(a, b); }
        else if (word == "director") { cin >> a >> b; staff[name] = make_shared<Director>(a, b); }
        else if (word == "leave") { cin >> a; staff[name]->takeLeave(a); }
        else if (word == "parts") {
            string text;
            for (int part : staff[name]->parts()) text += (text.empty() ? "" : " ") + to_string(part);
            cout << text << "\n";
        }
        else if (word == "pay") cout << staff[name]->pay() << "\n";
        else cout << staff[name]->slip() << "\n";
    }
}
