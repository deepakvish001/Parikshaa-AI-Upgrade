#include <bits/stdc++.h>
using namespace std;

class Employee {
    int basic;
    int leave = 0;

public:
    explicit Employee(int basic) : basic(basic) {}
    virtual ~Employee() = default;
    void takeLeave(int days) { leave = min(30, leave + days); }
    virtual vector<int> parts() const {
        int left = basic / 30 * (30 - leave);
        return {left, left * 20 / 100};
    }
    int pay() const {
        int sum = 0;
        for (int part : parts()) sum += part;
        return sum;
    }
    string slip() const {
        string text;
        for (int part : parts()) text += (text.empty() ? "" : " + ") + to_string(part);
        return text + " = " + to_string(pay());
    }
};

class Manager : public Employee {
    int team;

public:
    Manager(int basic, int team) : Employee(basic), team(team) {}
    vector<int> parts() const override {
        vector<int> all = Employee::parts();
        all.push_back(500 * team);
        return all;
    }
};

class Salesperson : public Employee {
    int sales;

public:
    Salesperson(int basic, int sales) : Employee(basic), sales(sales) {}
    vector<int> parts() const override {
        vector<int> all = Employee::parts();
        all.push_back(sales * 2 / 100);
        return all;
    }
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
