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
    static Payment nextPayment(const map<string, long long>& left) {
        for (const auto& [payer, owed] : left)
            for (const auto& [receiver, due] : left)
                if (due > 0 && owed + due == 0) return {payer, receiver, due};
        auto payer = left.begin(), receiver = left.begin();
        for (auto it = left.begin(); it != left.end(); ++it) {
            if (it->second < payer->second) payer = it;
            if (it->second > receiver->second) receiver = it;
        }
        return {payer->first, receiver->first, min(-payer->second, receiver->second)};
    }

public:
    vector<Payment> plan(map<string, long long>& balances) override {
        auto left = balances;
        vector<Payment> payments;
        auto open = [&] { return any_of(left.begin(), left.end(), [](const auto& b) { return b.second != 0; }); };
        while (open()) {
            Payment next = nextPayment(left);
            left[next.payer] += next.amount;
            left[next.receiver] -= next.amount;
            payments.push_back(next);
        }
        return payments;
    }
};

class Group {
    shared_ptr<Planner> planner;
    map<string, long long> balances;

    bool has(const string& name) const { return balances.count(name) > 0; }

public:
    explicit Group(shared_ptr<Planner> planner) : planner(move(planner)) {}

    bool join(const string& name) { return balances.emplace(name, 0).second; }

    bool spend(const string& payer, long long amount, const vector<string>& names) {
        if (!has(payer) || set<string>(names.begin(), names.end()).size() < names.size()) return false;
        for (const auto& name : names)
            if (!has(name)) return false;
        long long k = names.size();
        balances[payer] += amount;
        for (long long i = 0; i < k; i++) balances[names[i]] -= amount / k + (i < amount % k ? 1 : 0);
        return true;
    }

    bool pay(const string& payer, const string& receiver, long long amount) {
        if (payer == receiver || !has(payer) || !has(receiver)) return false;
        balances[payer] += amount;
        balances[receiver] -= amount;
        return true;
    }

    bool leave(const string& name) {
        if (!has(name) || balances[name] != 0) return false;
        balances.erase(name);
        return true;
    }

    long long balance(const string& name) const { return has(name) ? balances.at(name) : 0; }

    void usePlanner(shared_ptr<Planner> other) { planner = move(other); }

    vector<Payment> suggest() {
        auto copy = balances;
        return planner->plan(copy);
    }

    vector<Payment> settle() {
        auto payments = suggest();
        for (const auto& p : payments) pay(p.payer, p.receiver, p.amount);
        return payments;
    }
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
