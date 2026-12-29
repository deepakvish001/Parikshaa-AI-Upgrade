#include <bits/stdc++.h>
using namespace std;

class Plan {
    string name;
    int fee;

public:
    Plan(string name, int monthlyFee) : name(move(name)), fee(monthlyFee) {}
    virtual ~Plan() = default;
    int monthlyFee() const { return fee; }
    void setMonthlyFee(int newFee) { fee = newFee; }
    virtual int price(int months) const { return fee * months; }
    string describe(int months) const {
        return name + " " + to_string(months) + " " + to_string(price(months));
    }
};

class StudentPlan : public Plan {
public:
    using Plan::Plan;
    int price(int months) const override { return monthlyFee() / 2 * months; }
};

class YearlyPlan : public Plan {
public:
    using Plan::Plan;
    int price(int months) const override { return monthlyFee() * (months - months / 12 * 2); }
};

// ---- The program around your classes. ----
class TrialPlan : public Plan {
public:
    using Plan::Plan;
    int price(int months) const override { return monthlyFee() * (months - 1); }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Plan>> plans;
    while (q--) {
        string word, name;
        int n = 0;
        cin >> word >> name;
        if (word != "fee") cin >> n;
        if (word == "plain") plans[name] = make_shared<Plan>(name, n);
        else if (word == "student") plans[name] = make_shared<StudentPlan>(name, n);
        else if (word == "yearly") plans[name] = make_shared<YearlyPlan>(name, n);
        else if (word == "trial") plans[name] = make_shared<TrialPlan>(name, n);
        else if (word == "setfee") plans[name]->setMonthlyFee(n);
        else if (word == "fee") cout << plans[name]->monthlyFee() << "\n";
        else if (word == "price") cout << plans[name]->price(n) << "\n";
        else cout << plans[name]->describe(n) << "\n";
    }
}
