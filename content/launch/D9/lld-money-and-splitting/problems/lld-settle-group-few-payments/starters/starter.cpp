#include <bits/stdc++.h>
using namespace std;

struct Payment {
    string payer, receiver;
    long long amount;
};

struct Planner {
    virtual ~Planner() = default;
    virtual vector<Payment> plan(map<string, long long>& balances) = 0;
};

class FewPayments : public Planner {
public:
    vector<Payment> plan(map<string, long long>& balances) override { return {}; } // TODO
};

class Group {
public:
    explicit Group(shared_ptr<Planner> planner) {}
    bool join(const string& name) { return false; }
    bool spend(const string& payer, long long amount, const vector<string>& names) { return false; }
    bool pay(const string& payer, const string& receiver, long long amount) { return false; }
    bool leave(const string& name) { return false; }
    long long balance(const string& name) const { return 0; }
    void usePlanner(shared_ptr<Planner> planner) {}
    vector<Payment> suggest() { return {}; }
    vector<Payment> settle() { return {}; }
};

// ---- The program around your classes. ----
class FirstCollects : public Planner {
public:
    vector<Payment> plan(map<string, long long>& balances) override {
        vector<Payment> payments;
        if (balances.empty()) return payments;
        const string first = balances.begin()->first;
        for (const auto& [n, b] : balances)
            if (b < 0 && n != first) payments.push_back({n, first, -b});
        for (const auto& [n, b] : balances)
            if (b > 0 && n != first) payments.push_back({first, n, b});
        balances.clear();
        return payments;
    }
};

string show(const vector<Payment>& payments) {
    string line;
    for (const auto& p : payments) line += (line.empty() ? "" : " ") + p.payer + ">" + p.receiver + ":" + to_string(p.amount);
    return line.empty() ? "-" : line;
}

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Group>> groups;
    shared_ptr<Group> group;
    while (q--) {
        string name, a, b;
        long long amount;
        cin >> name;
        if (name == "group") {
            cin >> a;
            if (!groups.count(a)) groups[a] = make_shared<Group>(make_shared<FewPayments>());
            group = groups[a];
        } else if (name == "plan") {
            cin >> a;
            if (a == "few") group->usePlanner(make_shared<FewPayments>());
            else group->usePlanner(make_shared<FirstCollects>());
        } else if (name == "balance") {
            cin >> a;
            cout << group->balance(a) << "\n";
        } else if (name == "suggest") {
            cout << show(group->suggest()) << "\n";
        } else if (name == "settle") {
            cout << show(group->settle()) << "\n";
        } else {
            bool done;
            cin >> a;
            if (name == "join") done = group->join(a);
            else if (name == "leave") done = group->leave(a);
            else if (name == "pay") {
                cin >> b >> amount;
                done = group->pay(a, b, amount);
            } else {
                int k;
                cin >> amount >> k;
                vector<string> names(k);
                for (auto& n : names) cin >> n;
                done = group->spend(a, amount, names);
            }
            cout << (done ? "ok" : "no") << "\n";
        }
    }
}
